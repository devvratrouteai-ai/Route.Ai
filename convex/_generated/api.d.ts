/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as aiRouteOptimizer from "../aiRouteOptimizer.js";
import type * as auth from "../auth.js";
import type * as buses from "../buses.js";
import type * as chatbot from "../chatbot.js";
import type * as csvImport from "../csvImport.js";
import type * as fileUpload from "../fileUpload.js";
import type * as geocoding from "../geocoding.js";
import type * as geocodingBypass from "../geocodingBypass.js";
import type * as http from "../http.js";
import type * as router from "../router.js";
import type * as routes from "../routes.js";
import type * as school from "../school.js";
import type * as students from "../students.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  aiRouteOptimizer: typeof aiRouteOptimizer;
  auth: typeof auth;
  buses: typeof buses;
  chatbot: typeof chatbot;
  csvImport: typeof csvImport;
  fileUpload: typeof fileUpload;
  geocoding: typeof geocoding;
  geocodingBypass: typeof geocodingBypass;
  http: typeof http;
  router: typeof router;
  routes: typeof routes;
  school: typeof school;
  students: typeof students;
}>;
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;
