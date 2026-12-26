import type { PluginServerContext } from "@getrambla/plugin/server";

/**
 * Calls every `rambla.schedules` method and reports each outcome. Runs unchanged in a test and
 * inside a server plugin, so every plugin context is held to the same calls. It deletes the
 * schedule it creates; when creating is refused it aims the rest at `scheduleId`.
 */
export async function probeScheduleAccess(
  rambla: Pick<PluginServerContext["rambla"], "schedules">,
  input: { scheduleId: string; agentId: string },
) {
  let { scheduleId } = input;
  async function outcome(call: () => Promise<unknown>): Promise<string> {
    try {
      await call();
      return "ok";
    } catch (error) {
      return error instanceof Error ? error.message : String(error);
    }
  }
  return {
    list: await outcome(() => rambla.schedules.list()),
    create: await outcome(async () => {
      const created = await rambla.schedules.create({
        prompt: "Probe",
        cadence: { type: "cron", expression: "0 0 1 1 *" },
        target: { type: "agent", agentId: input.agentId },
      });
      scheduleId = created.id;
    }),
    inspect: await outcome(() => rambla.schedules.inspect(scheduleId)),
    logs: await outcome(() => rambla.schedules.logs(scheduleId)),
    update: await outcome(() => rambla.schedules.update(scheduleId, { name: "probed" })),
    pause: await outcome(() => rambla.schedules.pause(scheduleId)),
    resume: await outcome(() => rambla.schedules.resume(scheduleId)),
    runOnce: await outcome(() => rambla.schedules.runOnce(scheduleId)),
    delete: await outcome(() => rambla.schedules.delete(scheduleId)),
  };
}
