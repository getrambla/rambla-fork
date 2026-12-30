import Desktop from "../desktop/src/NativeRamblaDesktop";
import { createSqlite } from "./sqlite-ops";

export const { openDatabaseAsync } = createSqlite(Desktop);
