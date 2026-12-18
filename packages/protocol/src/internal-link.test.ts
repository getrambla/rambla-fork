import { describe, expect, it } from "vitest";
import {
  buildInternalLink,
  buildInternalLinkRoute,
  isRamblaInternalLinkTarget,
  parseInternalLink,
  type RamblaInternalLinkTarget,
} from "./internal-link.js";

describe("internal Rambla links", () => {
  it("round-trips agent, workspace, and static top-level targets", () => {
    const cases: Array<{ target: RamblaInternalLinkTarget; link: string; route: string }> = [
      {
        target: { kind: "agent", serverId: "server/main", agentId: "agent 123" },
        link: "rambla://h/server%2Fmain/agent/agent%20123",
        route: "/h/server%2Fmain/agent/agent%20123",
      },
      {
        target: { kind: "workspace", serverId: "srv-1", workspaceId: "ws-42" },
        link: "rambla://h/srv-1/workspace/ws-42",
        route: "/h/srv-1/workspace/ws-42",
      },
      {
        target: { kind: "route", route: "/settings" },
        link: "rambla://settings",
        route: "/settings",
      },
      {
        target: { kind: "route", route: "/settings/general" },
        link: "rambla://settings/general",
        route: "/settings/general",
      },
      {
        target: { kind: "route", route: "/settings/notifications" },
        link: "rambla://settings/notifications",
        route: "/settings/notifications",
      },
      {
        target: { kind: "route", route: "/sessions" },
        link: "rambla://sessions",
        route: "/sessions",
      },
      {
        target: { kind: "route", route: "/schedules" },
        link: "rambla://schedules",
        route: "/schedules",
      },
      {
        target: { kind: "route", route: "/open-project" },
        link: "rambla://open-project",
        route: "/open-project",
      },
      {
        target: { kind: "route", route: "/new" },
        link: "rambla://new",
        route: "/new",
      },
    ];

    for (const entry of cases) {
      expect(buildInternalLink(entry.target)).toBe(entry.link);
      expect(buildInternalLinkRoute(entry.target)).toBe(entry.route);
      expect(parseInternalLink(entry.link)).toEqual(entry.target);
      expect(isRamblaInternalLinkTarget(entry.target)).toBe(true);
    }
  });

  it("normalizes uppercase scheme, host, trailing slashes, and settings section casing", () => {
    expect(parseInternalLink("RAMBLA://SETTINGS/GENERAL/")).toEqual({
      kind: "route",
      route: "/settings/general",
    });
    expect(parseInternalLink("RAMBLA://SESSIONS/")).toEqual({
      kind: "route",
      route: "/sessions",
    });
    expect(parseInternalLink("RAMBLA://H/srv-1/agent/a-1")).toEqual({
      kind: "agent",
      serverId: "srv-1",
      agentId: "a-1",
    });
  });

  it("rejects Electron bundle origin, pairing links, query/hash mutations, and unknown routes", () => {
    const rejected = [
      "rambla://app/",
      "rambla://app/h/srv/agent/a1",
      "rambla://app/settings",
      "rambla://pair#offer=abc",
      "rambla://pair#connect=abc",
      "rambla://pair",
      "rambla://h/srv/agent/a1?message=hello",
      "rambla://h/srv/agent/a1#frag",
      "rambla://h/srv/agent/a1/extra",
      "rambla://h/srv/workspace/ws1?open=terminal:t1",
      "rambla://h/srv/unknown/id",
      "rambla://h/srv",
      "rambla://settings/unknown-section",
      "rambla://settings/general/extra",
      "rambla://new?dir=/tmp",
      "rambla://sessions/extra",
      "rambla://unknown",
      "rambla://user@settings",
      "rambla://settings:8080",
      "https://h/srv/agent/a1",
      "rambla://h/%E0%A4%A/agent/a1",
      "not-a-url",
    ];

    for (const candidate of rejected) {
      expect(parseInternalLink(candidate), `expected null for ${candidate}`).toBeNull();
    }
  });

  it("validates runtime target payloads with isRamblaInternalLinkTarget", () => {
    expect(isRamblaInternalLinkTarget(null)).toBe(false);
    expect(isRamblaInternalLinkTarget({})).toBe(false);
    expect(isRamblaInternalLinkTarget({ kind: "agent", serverId: "", agentId: "a" })).toBe(false);
    expect(isRamblaInternalLinkTarget({ kind: "workspace", serverId: "s", workspaceId: " " })).toBe(
      false,
    );
    expect(isRamblaInternalLinkTarget({ kind: "route", route: "/pair" })).toBe(false);
    expect(isRamblaInternalLinkTarget({ kind: "route", route: "/settings/evil" })).toBe(false);
  });
});
