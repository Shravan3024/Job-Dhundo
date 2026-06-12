import { generateWorkflowId } from '../utils/helpers.js';

/**
 * AgentOrchestrator — coordinates multiple agent steps in a workflow,
 * tracking status for each step and returning the full activity log.
 *
 * Usage:
 *   const orchestrator = new AgentOrchestrator();
 *   const result = await orchestrator.run([
 *     { name: 'Parse Resume',     agent: resumeAnalyzer,  input: { resumeText } },
 *     { name: 'Discover Jobs',    agent: jobDiscovery,    input: { skills } },
 *     { name: 'Score Matches',    agent: matchScoring,    input: { profile, job } },
 *   ]);
 */
export default class AgentOrchestrator {
  constructor() {
    /** @type {Map<string, object>} workflowId → workflow state */
    this.workflows = new Map();
  }

  /**
   * Run a sequence of agent steps.
   *
   * @param {string} userId The ID of the user initiating the workflow
   * @param {Array<{ name: string, agent: import('./agents/BaseAgent.js').default, input: object }>} steps
   * @returns {Promise<{ workflowId: string, status: string, steps: object[], results: object }>}
   */
  async run(userId, steps) {
    const workflowId = generateWorkflowId();

    // Initialise workflow state
    const workflow = {
      workflowId,
      userId,
      status: 'in_progress',
      startedAt: new Date().toISOString(),
      completedAt: null,
      steps: steps.map((s, i) => ({
        index: i,
        name: s.name,
        agent: s.agent.name,
        status: 'pending',
        startedAt: null,
        completedAt: null,
        duration: null,
        error: null,
      })),
      results: {},
    };

    this.workflows.set(workflowId, workflow);

    // Execute steps sequentially
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const stepState = workflow.steps[i];

      stepState.status = 'in_progress';
      stepState.startedAt = new Date().toISOString();

      try {
        const result = await step.agent.execute(step.input);

        stepState.status = result.success ? 'completed' : 'failed';
        stepState.completedAt = new Date().toISOString();
        stepState.duration = result.duration;

        if (result.success) {
          workflow.results[step.name] = result.data;
        } else {
          stepState.error = result.error;
          // Don't break — allow subsequent steps to attempt execution
        }
      } catch (error) {
        stepState.status = 'failed';
        stepState.completedAt = new Date().toISOString();
        stepState.error = error.message;
      }
    }

    // Finalise workflow
    const allCompleted = workflow.steps.every((s) => s.status === 'completed');
    const anyFailed = workflow.steps.some((s) => s.status === 'failed');
    workflow.status = allCompleted ? 'completed' : anyFailed ? 'partial' : 'completed';
    workflow.completedAt = new Date().toISOString();

    return workflow;
  }

  /**
   * Retrieve the current state of a workflow by ID and User ID.
   */
  getWorkflow(workflowId, userId) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow || String(workflow.userId) !== String(userId)) return null;
    return workflow;
  }

  /**
   * List all tracked workflows for a user (most recent first).
   */
  listWorkflows(userId) {
    return Array.from(this.workflows.values())
      .filter((w) => String(w.userId) === String(userId))
      .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt));
  }
}
