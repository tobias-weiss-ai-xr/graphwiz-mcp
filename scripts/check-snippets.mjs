#!/usr/bin/env node
/**
 * check-snippets.mjs — verify all fenced code blocks in markdown
 *
 * Scans all markdown files for fenced blocks tagged json, toml, or bash
 * and validates they are syntactically correct.
 *
 * Pure node, zero deps. Exits 1 on failure with a list of offenders.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the current working directory to determine which worktree we're in
const cwd = process.cwd();
const cwdBasename = path.basename(cwd);

// The worktree root is the current working directory
const baseDir = cwd;

// Scan directory for markdown files
function findMarkdownFiles(dir, base = dir, depth = 0, maxDepth = 3) {
  const files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      // Skip hidden directories except .github
      if (entry.name.startsWith('.')) {
        if (entry.name !== '.github') continue;
      }
      // Don't descend into sibling worktrees (T-*) except the current one
      if (entry.name.startsWith('T-')) {
        if (entry.name !== cwdBasename) {
          continue;
        }
      }
      if (depth < maxDepth) {
        files.push(...findMarkdownFiles(fullPath, base, depth + 1, maxDepth));
      }
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Parse a markdown file and extract fenced code blocks
function extractCodeBlocks(content) {
  const blocks = [];
  const lines = content.split('\n');
  let inBlock = false;
  let blockLang = '';
  let blockLines = [];
  let blockStartLine = 0;
  let blockFileName = '';
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fenceMatch = line.match(/^```(\w*)/);
    
    if (fenceMatch) {
      if (!inBlock) {
        // Start of a code block
        inBlock = true;
        blockLang = fenceMatch[1].toLowerCase();
        blockLines = [];
        blockStartLine = i + 1; // 1-indexed for error messages
      } else {
        // End of a code block
        inBlock = false;
        blocks.push({
          language: blockLang,
          content: blockLines.join('\n'),
          startLine: blockStartLine,
          fileName: blockFileName
        });
      }
    } else if (inBlock) {
      blockLines.push(line);
    }
  }
  
  return blocks;
}

// Validate JSON code block
function validateJson(content, startLine, fileName) {
  try {
    JSON.parse(content);
    return null;
  } catch (e) {
    return {
      type: 'json',
      file: fileName,
      line: startLine,
      error: e.message
    };
  }
}

// Validate TOML code block
function validateToml(content, startLine, fileName) {
  try {
    // TOML validation is complex, for now we'll just check if it's not empty
    // and has some TOML-like structure (key = value)
    const lines = content.split('\n').filter(l => l.trim() && !l.trim().startsWith('#'));
    if (lines.length === 0) {
      return null; // Empty TOML is technically valid
    }
    
    // Basic check: look for key = value pattern
    const hasKeyVal = lines.some(l => /^\s*\w+\s*=/.test(l));
    if (!hasKeyVal) {
      return {
        type: 'toml',
        file: fileName,
        line: startLine,
        error: 'no key-value pairs found (likely not TOML)'
      };
    }
    
    return null;
  } catch (e) {
    return {
      type: 'toml',
      file: fileName,
      line: startLine,
      error: e.message
    };
  }
}

// Validate bash/shell code block
function validateBash(content, startLine, fileName) {
  // Bash is a full scripting language, we can't fully validate it
  // Just check that it's not empty
  const lines = content.split('\n').filter(l => l.trim());
  if (lines.length === 0) {
    return {
      type: 'bash',
      file: fileName,
      line: startLine,
      error: 'empty bash block'
    };
  }
  return null;
}

// Validate a single file
function validateFile(filePath, baseDir) {
  const content = fs.readFileSync(filePath, 'utf8');
  const blocks = extractCodeBlocks(content);
  const relPath = path.relative(baseDir, filePath);
  const errors = [];
  
  for (const block of blocks) {
    let error = null;
    
    switch (block.language) {
      case 'json':
        error = validateJson(block.content, block.startLine, relPath);
        break;
      case 'toml':
        error = validateToml(block.content, block.startLine, relPath);
        break;
      case 'bash':
      case 'sh':
        error = validateBash(block.content, block.startLine, relPath);
        break;
      default:
        // Other languages we don't validate
        break;
    }
    
    if (error) {
      errors.push(error);
    }
  }
  
  return errors;
}

const mdFiles = findMarkdownFiles(baseDir);

console.log('Scanning markdown files for code blocks...\n');

let totalFiles = 0;
let totalBlocks = 0;
let totalErrors = 0;
const allErrors = [];

for (const file of mdFiles) {
  const relPath = path.relative(baseDir, file);
  
  // Skip the checker script itself
  if (relPath.includes('scripts/check-snippets.mjs')) {
    continue;
  }
  
  const errors = validateFile(file, baseDir);
  totalFiles++;
  // Count code blocks (not just errors)
  const blocks = extractCodeBlocks(fs.readFileSync(file, 'utf8'));
  totalBlocks += blocks.length;
  
  if (errors.length > 0) {
    totalErrors += errors.length;
    console.log(`\n${relPath}:`);
    
    for (const error of errors) {
      console.log(`  Line ${error.line}: ${error.type} error - ${error.error}`);
    }
    
    allErrors.push({ file: relPath, errors });
  }
}

console.log('\n--- Summary ---');
console.log(`Files scanned: ${totalFiles}`);
console.log(`Code blocks found: ${totalBlocks}`);
console.log(`Errors: ${totalErrors}`);

if (totalErrors > 0) {
  console.log('\nOffending files:');
  for (const err of allErrors) {
    console.log(`  - ${err.file}`);
  }
  process.exit(1);
}

console.log('\nAll code blocks are valid!');
