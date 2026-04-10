# Glob

- Fast file pattern matching tool that works with any codebase size
- Supports glob patterns like "**/*.js" or "src/**/*.ts"
- Returns matching file paths sorted by modification time
- Use this tool when you need to find files by name patterns
- Speculatively batch multiple searches where useful — run them in parallel in a single response.
- If more than 2,000 files match the pattern, only the first 2,000 will be returned