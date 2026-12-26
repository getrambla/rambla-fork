/**
 * @vitest-environment jsdom
 */
import type { DaemonClient } from "@getrambla/client/internal/daemon-client";
import { waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { connectReconnectingHost } from "@/test/reconnecting-host";
import { useDirectorySearch, useGithubRepositorySearch } from "./searches";

type DirectorySuggestions = Awaited<ReturnType<DaemonClient["getDirectorySuggestions"]>>;
type GithubSearch = Awaited<ReturnType<DaemonClient["searchGithubRepositories"]>>;

describe("add-project-flow searches", () => {
  it("keeps cached directory search results across disconnect and reconnect", async () => {
    const connection = await connectReconnectingHost({
      serverId: "dir-search-host",
      answers: {
        getDirectorySuggestions: async () =>
          ({
            requestId: "dir-1",
            entries: [{ path: "/code/rambla", kind: "directory" }],
          }) as DirectorySuggestions,
      },
    });
    const { result } = connection.render(() =>
      useDirectorySearch({ hostId: "dir-search-host", query: "rambla", enabled: true }),
    );
    await waitFor(() => expect(result.current.items).toEqual(["/code/rambla"]));
    expect(result.current.pending).toBe(false);

    await connection.disconnect();
    expect(result.current).toEqual({ items: ["/code/rambla"], pending: false, error: null });

    await connection.reconnect();
    expect(result.current).toEqual({ items: ["/code/rambla"], pending: false, error: null });
  });

  it("keeps cached GitHub search results across disconnect and reconnect", async () => {
    const repo = {
      id: "repo-1",
      nameWithOwner: "getrambla/rambla",
      cloneUrl: "https://github.com/getrambla/rambla.git",
      description: "Rambla",
    };
    const connection = await connectReconnectingHost({
      serverId: "gh-search-host",
      answers: {
        searchGithubRepositories: async () =>
          ({
            requestId: "gh-1",
            available: true,
            repositories: [repo],
          }) as GithubSearch,
      },
    });
    const { result } = connection.render(() =>
      useGithubRepositorySearch({ hostId: "gh-search-host", query: "rambla", enabled: true }),
    );
    await waitFor(() => expect(result.current.items).toEqual([repo]));
    expect(result.current.pending).toBe(false);

    await connection.disconnect();
    expect(result.current).toEqual({ items: [repo], pending: false, error: null });

    await connection.reconnect();
    expect(result.current).toEqual({ items: [repo], pending: false, error: null });
  });
});
