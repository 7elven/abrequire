/**
 * Register your module paths and types here via module augmentation:
 *
 * declare module 'abrequire' {
 *   interface AbrequireModules {
 *     'app/db/mysql': typeof import('./app/db/mysql');
 *     'app/utils/helper': typeof import('./app/utils/helper');
 *   }
 * }
 */
export interface AbrequireModules {}

/**
 * Require a module using an absolute path from the project root.
 *
 * When the path is registered in AbrequireModules, the return type is inferred automatically.
 * Otherwise, you can provide the type explicitly: use<MyModule>('app/my-module')
 *
 * @example
 * const mysql = use('app/db/mysql')  // typed if registered in AbrequireModules
 * const helper = use<Helper>('app/utils/helper')  // explicit type
 */
declare function use<K extends keyof AbrequireModules>(path: K): AbrequireModules[K];
declare function use<T = any>(path: string): T;

export = use;
