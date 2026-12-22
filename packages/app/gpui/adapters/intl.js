import { installIntlPolyfills } from "./intl-polyfill";

installIntlPolyfills(() => require("../desktop/src/NativeRamblaDesktop").default.timezone());
