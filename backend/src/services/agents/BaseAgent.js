/**
 * BaseAgent — abstract base class for all AI agent services.
 *
 * Subclasses MUST override:
 *   - executeMock(input)   → returns realistic mock data
 *   - executeAI(input)     → stub for real Gemini SDK integration
 *
 * The public `execute(input)` method delegates to mock or AI based on the
 * `useMock` flag and wraps everything in consistent logging / error handling.
 */
export default class BaseAgent {
  /**
   * @param {string} name  Human-readable agent name
   * @param {object} opts  Options
   * @param {boolean} opts.useMock  Whether to use mock data (default: true)
   */
  constructor(name, { useMock = true } = {}) {
    if (new.target === BaseAgent) {
      throw new Error('BaseAgent is abstract and cannot be instantiated directly');
    }
    this.name = name;
    this.useMock = useMock;
  }

  /**
   * Main entry point — call this from route handlers.
   * @param {object} input  Agent-specific input payload
   * @returns {Promise<{success: boolean, data?: any, error?: string, agent: string, duration: number}>}
   */
  async execute(input) {
    const start = Date.now();
    console.log(`[${this.name}] Starting execution (mock=${this.useMock})`);

    try {
      const data = this.useMock
        ? await this.executeMock(input)
        : await this.executeAI(input);

      const duration = Date.now() - start;
      console.log(`[${this.name}] Completed in ${duration}ms`);

      return { success: true, data, agent: this.name, duration };
    } catch (error) {
      const duration = Date.now() - start;
      console.error(`[${this.name}] Failed after ${duration}ms: ${error.message}`);
      return { success: false, error: error.message, agent: this.name, duration };
    }
  }

  /**
   * Override in subclass — return mock data.
   */
  async executeMock(_input) {
    throw new Error(`${this.name}: executeMock() not implemented`);
  }

  /**
   * Override in subclass — call Gemini SDK.
   */
  async executeAI(_input) {
    // TODO: Integrate with @google/genai (Gemini) SDK
    throw new Error(`${this.name}: executeAI() not implemented — Gemini integration pending`);
  }
}
