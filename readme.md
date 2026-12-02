# @aboutbits/ts-config

[![GitHub release](https://img.shields.io/github/v/release/aboutbits/ts-config)](https://github.com/aboutbits/ts-config/pkgs/npm/ts-config)
[![license](https://img.shields.io/github/license/aboutbits/ts-config)](https://github.com/aboutbits/ts-config/blob/main/license.md)

AboutBit's [TypeScript](https://www.typescriptlang.org/) config presets

## Usage

Install the package, assuming that you have TypeScript already installed:

```sh
npm i -D @aboutbits/ts-config
```

### For TypeScript without React

`tsconfig.json`

```json
{
  "extends": "@aboutbits/ts-config"
}
```

### For TypeScript with React

`tsconfig.json`

```json
{
  "extends": "@aboutbits/ts-config/react"
}
```

### Requirements

The presets target ESM-only projects on Node.js 26 that are built with a bundler (tsdown, Vite, Next.js, …) and need TypeScript 6 or newer:

- `module: esnext` with `moduleResolution: bundler`
- `target: es2025` (the React preset limits the `lib` to `es2020` and the DOM)
- `verbatimModuleSyntax`, so type-only imports must use `import type`
- `useDefineForClassFields` is on by default with this target: a class field without an initializer is set to `undefined` after `super()` and overwrites a value the base class constructor set. Mark such fields with `declare`.

TypeScript 6 no longer includes `@types/*` packages automatically. In a Node.js project, install `@types/node` and add it to the `types` field:

```sh
npm i -D @types/node@^26
```

```json
{
  "extends": "@aboutbits/ts-config",
  "compilerOptions": {
    "types": ["node"]
  }
}
```

## Build & Publish

To build and publish the package, visit the GitHub Actions page of the repository.

You can choose between two workflows:
- `Release Package` to publish a new version of the package.
- `Pre-Release Package` to publish a new pre-release version of the package.

**Note:** Pre-releases need to be supplied with a pre-id.

**Note:** To increment a pre-release, you have to run the normal release workflow and select "prerelease". For this action you need to already be on a pre-release version.

## Information

AboutBits is a company based in South Tyrol, Italy. You can find more information about us
on [our website](https://aboutbits.it).

### Support

For support, please contact [info@aboutbits.it](mailto:info@aboutbits.it).

### Credits

- [All Contributors](../../contributors)

### License

The MIT License (MIT). Please see the [license file](license.md) for more information.
