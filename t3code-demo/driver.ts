import * as Layer from "effect/Layer";
import { ConnectionDriver } from "../../../../packages/client-runtime/src/connection/driver.ts?real";
import { fakeDriver } from "../../test/fakeEnvironment";

export * from "../../../../packages/client-runtime/src/connection/driver.ts?real";
export const layer = Layer.succeed(ConnectionDriver, fakeDriver as never);
