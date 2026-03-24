# abrequire
A-B-Require is pretty require with absolute path. Simply Easy Smaller < 1Kb

## Problem
When the directory structure of your Node.js application (not library!) has some depth, you end up with a lot of annoying relative paths in your require calls like:
```javascript
const mysql = require('../../../../db/mysql')
```
Those suck for maintenance and they're ugly. [link](https://gist.github.com/branneman/8048520)

## Install
```bash
npm install abrequire --save
```

## How to use
```javascript
global.use = require('abrequire')
```
or
```javascript
const use = require('abrequire')
```

## Example

Project structure:
```
root/
├── app/
│   ├── db/
│   │   ├── mysql.js
│   │   └── mongoose.js
│   └── routes/
│       └── group/
│           └── subGroup/
│               └── router.js
├── server.js
├── node_modules/
└── package.json
```

Instead of relative paths:
```javascript
const mysql = require('../../../../db/mysql')
```

Use absolute paths from the project root:
```javascript
const use = require('abrequire')
const mysql = use('app/db/mysql')
```

## TypeScript Support

abrequire includes TypeScript type definitions out of the box.

### Basic usage with explicit type

Provide the type manually using a generic parameter:

```typescript
import use = require('abrequire')

const mysql = use<typeof import('./app/db/mysql')>('app/db/mysql')
```

### Automatic type inference via module augmentation

For the best experience, register your module paths and their types once using
TypeScript's module augmentation. After that, `use()` will automatically infer
the correct return type for each registered path — no generics needed at the call site.

**Step 1** — Create a declaration file in your project (e.g. `global.d.ts`):

```typescript
declare module 'abrequire' {
  interface AbrequireModules {
    'app/db/mysql': typeof import('./app/db/mysql')
    'app/db/mongoose': typeof import('./app/db/mongoose')
    'app/utils/helper': typeof import('./app/utils/helper')
  }
}
```

**Step 2** — Use `use()` anywhere in your project with full type safety:

```typescript
import use = require('abrequire')

const mysql = use('app/db/mysql')       // type is inferred automatically
const mongoose = use('app/db/mongoose') // type is inferred automatically
```

Unregistered paths fall back to `any`, so you can still use them freely:

```typescript
const something = use('app/other/module') // type: any
```

## Authors

* **Nonthachai Korninai** - [Github](https://github.com/7elven)

## License

This project is licensed under the MIT License
