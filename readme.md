# Custom ID

Forked from [github.com/fazlulkarimweb/custom-id](https://github.com/fazlulkarimweb/custom-id)

A tiny, unique but customizable, human-friendly, CSPRNG-based string ID generator for JavaScript and TypeScript.

---

## Installation

**npm**

```bash
npm i n-custom-id
```

**yarn**

```bash
yarn add n-custom-id
```

**Requirements:** Node.js >= 12.0.0

---

## Usage

You **must** pass an object (can be empty). An empty object gives a default 8-character ID.

### CommonJS (Node)

```js
const customId = require("n-custom-id");

customId({});                                    // "52QJ57IP" (8 chars)
customId({ randomLength: 4 });                   // 16-char ID
customId({ prefix: "INV", randomLength: 3 });    // "INV064EAE518OCJ" (invoice-style ref)
customId({ name: "Jane", email: "jane@acme.com", lowerCase: true });
```

### ESM

```js
import customId from "n-custom-id";

const id = customId({});
```

### TypeScript

Types are included. You get full IntelliSense and type checking for the options object.

```ts
import customId, { CustomIdOptions } from "n-custom-id";

const id: string = customId({ randomLength: 4 });

const opts: CustomIdOptions = {
  prefix: "TXN",
  sufix: "END",
  randomLength: 3,
  lowerCase: true,
};
customId(opts);
```

### ID format

Each ID is built from **four segments** of length `randomLength` (default 2):

- **firstId** — digits only (e.g. `01`–`99`)
- **name** — letters from `name` (or random A–Z)
- **lastId** — digits only
- **email** — letters from `email` (or random A–Z)

**Default order:** `firstId + name + lastId + email` → e.g. `52QJ57IP`  
**With `alphaFirst: true`:** `name + firstId + email + lastId` → starts with a letter

Total length (without prefix/suffix) = **4 × randomLength** (e.g. 8 for default, 12 for `randomLength: 3`, 16 for `randomLength: 4`).

---

## Use cases

Human-friendly IDs for **payment or bill references**, **service request IDs**, **transaction IDs**, **OTPs**, **activation codes**, **invitation keys**, **database random IDs**, **React keys**, etc.

---

## API reference

All options are optional. Pass an empty object `{}` for defaults.

| Option         | Type    | Default | Description |
|----------------|---------|---------|-------------|
| `name`         | string  | —       | Used to derive the name segment (sanitized to alphanumeric). |
| `email`        | string  | —       | Used to derive the email segment (sanitized to alphanumeric). |
| `randomLength` | number  | `2`     | Length of each segment. Total ID length = 4 × randomLength. |
| `lowerCase`    | boolean | `false` | Return the ID in lowercase. |
| `prefix`       | string  | `""`    | Prepended to the generated ID. |
| `sufix`        | string  | `""`    | Appended to the generated ID (key is `sufix` for backward compatibility). |
| `alphaFirst`   | boolean | `false` | If `true`, segment order is name + firstId + email + lastId (ID starts with a letter). |
| `uniqueId`     | number  | —       | Accepted for backward compatibility; no longer used (entropy comes from CSPRNG). |

**Throws** if the first argument is `undefined` (you must pass an object).

### Examples

**Default 8-char ID**

```js
customId({});
// e.g. "52QJ57IP"
```

**12- or 16-char ID (e.g. for references)**

```js
customId({ randomLength: 3 });  // 12 chars
customId({ randomLength: 4 });  // 16 chars
```

**Payment / invoice reference**

```js
customId({ prefix: "INV", randomLength: 4 });
// e.g. "INV8108ZUFK1508YQQV"
```

**Lowercase, with name and email**

```js
customId({
  name: "Jhon Doe",
  email: "jhondoe@gmail.com",
  randomLength: 2,
  lowerCase: true,
});
```

**Prefixed and suffixed**

```js
customId({ prefix: "PRFX", sufix: "SFX", randomLength: 2 });
// e.g. "PRFX89KL43ZYSFX"
```

**Start with a letter (`alphaFirst`)**

```js
customId({ name: "Jane", email: "j@x.co", alphaFirst: true });
// e.g. "JA12NE34JK" (name segment first)
```

---

## Why this fork?

- Resolve deprecation warnings and dependency vulnerabilities.
- Use **CSPRNG** (cryptographically secure random) for all generated characters.
- Human-friendly alphabets: digits for ref-like segments, letters for name/email.
- Added options: `prefix`, `sufix`, `alphaFirst`.
- TypeScript declarations included (`index.d.ts`).
- Node.js engine requirement: `>=12.0.0`.

## Why the new package name?

Pull requests to the original [custom-id](https://www.npmjs.com/package/custom-id) were pending. We publish as **[n-custom-id](https://www.npmjs.com/package/n-custom-id)**. You can still use the original package from npm if you prefer.

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first. Please update tests as appropriate.

## License

[MIT](https://github.com/fazlulkarimweb/custom-Id/blob/master/license)
