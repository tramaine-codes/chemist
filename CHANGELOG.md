# Changelog

## [3.0.1](https://github.com/tramaine-codes/chemist/compare/v3.0.0...v3.0.1) (2026-12-29)

## 3.0.0 (2026-12-29)

### ⚠ BREAKING CHANGES

- the package is now @tramaine-codes/chemist (previously
  @triviumsoftware/pack-it) and requires Node.js ^22.24.0 || ^24.24.0 || >=26.15.0.

### build

- publish as @tramaine-codes/chemist via trusted publishing
  ([12301d3](https://github.com/tramaine-codes/chemist/commit/12301d3c1dd64385224f98cc51487ae25e6fd6e7))

### Bug Fixes

- create the compression destination before writing the archive
  ([9a83017](https://github.com/tramaine-codes/chemist/commit/9a8301794baa372b02eb355ccc6749f3e37142d8))
- pass clone arguments to git in the correct order
  ([b39dcc3](https://github.com/tramaine-codes/chemist/commit/b39dcc3af0fcfd40d87bd636a5e06dfe921ba861))

## [2.0.5](https://github.com/tramaine-codes/chemist/compare/v2.0.4...v2.0.5) (2022-08-08)

## [2.0.4](https://github.com/tramaine-codes/chemist/compare/v2.0.3...v2.0.4) (2022-08-08)

## [2.0.3](https://github.com/tramaine-codes/chemist/compare/v2.0.2...v2.0.3) (2022-08-07)

## [2.0.2](https://github.com/tramaine-codes/chemist/compare/v2.0.1...v2.0.2) (2022-08-07)

### Bug Fixes

- ensure that chemist always grabs the version from its own package json file
  ([48f2d7f](https://github.com/tramaine-codes/chemist/commit/48f2d7f732d9c9d602303a09e13e14b937bb4bba))

## [2.0.1](https://github.com/tramaine-codes/chemist/compare/v2.0.0...v2.0.1) (2022-07-30)

## [2.0.0](https://github.com/tramaine-codes/chemist/compare/v1.6.0...v2.0.0) (2022-07-30)

### ⚠ BREAKING CHANGES

- change domain metaphor to recipes and cooking

### Features

- add clean and clone features
  ([bffc054](https://github.com/tramaine-codes/chemist/commit/bffc054d791b7ea84896d18995f609200eeb7b49))
- add clean modules script
  ([2917c48](https://github.com/tramaine-codes/chemist/commit/2917c481263dc35963b1e58e31363dd68969063f))
- add command aliases
  ([ba4c379](https://github.com/tramaine-codes/chemist/commit/ba4c37975cf3448f148e11862ed8d11fb948dac6))
- add download cli command
  ([8832184](https://github.com/tramaine-codes/chemist/commit/88321845e6174b4271a14f2167768e08f5a0c51f))
- add event emitter
  ([6701a7f](https://github.com/tramaine-codes/chemist/commit/6701a7f7737c3a1c4fdfd84cec844fd4cb91a547))
- add npm install and build capabilities
  ([6809e25](https://github.com/tramaine-codes/chemist/commit/6809e256a9dbb35699b0c5eb07a4d140de98e5fb))
- add npm install prod dependencies feature
  ([2c81e70](https://github.com/tramaine-codes/chemist/commit/2c81e701232aafa9facd94d9422a05614c5f822e))
- add prepare command
  ([33eba3a](https://github.com/tramaine-codes/chemist/commit/33eba3a76af331ed6bbce5f36221ba1c8ce3a574))
- add title box and add lab and lab tech
  ([5b7a78e](https://github.com/tramaine-codes/chemist/commit/5b7a78ebe17b9e0d385e696bbd23f00a3225c33a))
- add version to artifact
  ([fc54a8f](https://github.com/tramaine-codes/chemist/commit/fc54a8fda3a4a816a1b57d5551f6f145ddad8f27))
- add zip recipe
  ([61b5845](https://github.com/tramaine-codes/chemist/commit/61b5845e236e15ae97dcf6184b8770f7b99f6169))
- add zip settings
  ([3de88d2](https://github.com/tramaine-codes/chemist/commit/3de88d2538c71ba05b9c393d5a9c7fc301e5ebc4))
- change domain metaphor to recipes and cooking
  ([c759d67](https://github.com/tramaine-codes/chemist/commit/c759d6793ef43815a09047843a343bbf899617bb))

### Bug Fixes

- add cwd to use of zip utility
  ([b7183d0](https://github.com/tramaine-codes/chemist/commit/b7183d004ca4336b4d5272beddf59fa282f9475c))
- correct dir misspelling
  ([cb04517](https://github.com/tramaine-codes/chemist/commit/cb0451710bf0ef34976fcba2cd8b25b88c06ce44))
- correct script name
  ([e16951a](https://github.com/tramaine-codes/chemist/commit/e16951af76dc9fe3b2df0f6d6f867a8564b7efdf))
- key on stream close event
  ([8ba19f2](https://github.com/tramaine-codes/chemist/commit/8ba19f22765a9a933268f9a1aa6a80a859f89301))
- make method async
  ([e5992e7](https://github.com/tramaine-codes/chemist/commit/e5992e78e8552f17429bf6d81cd9084bc0b68dde))
