// src/tools/filter.ts
// Tool filtering - controls which tools are loaded and registered with the agent

/**
 * Tool filter manager to control which tools are loaded and registered with the agent.
 * Supports a whitelist (--tools CLI flag) and a blacklist (disabledTools settings key).
 */
class ToolFilterManager {
  private enabledTools: string[] | null = null; // null = all tools enabled (whitelist)
  private disabledTools: Set<string> = new Set(); // blacklist

  /**
   * Set which tools are enabled for this session (whitelist).
   * @param toolsString - Comma-separated list of tool names, or empty string for no tools
   */
  setEnabledTools(toolsString: string): void {
    if (toolsString === "") {
      this.enabledTools = [];
    } else {
      this.enabledTools = toolsString
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
    }
  }

  /**
   * Set which tools are disabled for this session (blacklist).
   * @param tools - Array of tool names to disable
   */
  setDisabledTools(tools: string[]): void {
    this.disabledTools = new Set(tools);
  }

  /**
   * Check if a tool is enabled (blacklist checked first, then whitelist).
   * @param toolName - Name of the tool to check
   * @returns true if the tool should be loaded, false otherwise
   */
  isEnabled(toolName: string): boolean {
    if (this.disabledTools.has(toolName)) {
      return false;
    }
    if (this.enabledTools === null) {
      return true;
    }
    return this.enabledTools.includes(toolName);
  }

  /**
   * Get list of enabled tools (null means all tools, subject to blacklist).
   */
  getEnabledTools(): string[] | null {
    return this.enabledTools ? [...this.enabledTools] : null;
  }

  /**
   * Get list of disabled tools.
   */
  getDisabledTools(): string[] {
    return [...this.disabledTools];
  }

  /**
   * Check if the whitelist filter is active (i.e., not all tools enabled).
   * Does not reflect blacklist state.
   */
  isActive(): boolean {
    return this.enabledTools !== null;
  }

  /**
   * Reset to default (all tools enabled, no blacklist).
   */
  reset(): void {
    this.enabledTools = null;
    this.disabledTools = new Set();
  }
}

// Use globalThis to ensure singleton across bundle
// This prevents Bun's bundler from creating duplicate instances
const FILTER_KEY = Symbol.for("@letta/toolFilter");

type GlobalWithFilter = typeof globalThis & {
  [key: symbol]: ToolFilterManager;
};

function getFilter(): ToolFilterManager {
  const global = globalThis as GlobalWithFilter;
  if (!global[FILTER_KEY]) {
    global[FILTER_KEY] = new ToolFilterManager();
  }
  return global[FILTER_KEY];
}

export const toolFilter = getFilter();
