# trade-imports-entra-stub

Entra ID stub service providing OAuth 2.0/OIDC endpoints for Trade Imports Nexus Team testing and development.

- [Requirements](#requirements)
- [Quick Start](#quick-start)
- [Available Endpoints](#endpoints)
- [Docker](#docker)
- [Licence](#licence)

## Requirements

- nvm
- [Node.js](http://nodejs.org/) (at least version 26)

## Quick Start

Use supported version of Node:

```
nvm use
```
Ensure you are using at least Node v26.

Install dependencies:

```bash
npm install
```

Run:

```bash
npm run dev
```

Run with Debugging:

```bash
npm run dev:debug
```

## Clients and Users

Clients and users are defined in the codebase:

- [src/server/common/clients.js](src/server/common/clients.js)
- [src/server/common/users.js](src/server/common/users.js)

## Public / Private Keys

Keys used to sign and verify tokens are defined in the codebase:

- [src/server/common/keys.js](src/server/common/keys.js)

## Endpoints

- `GET/POST /authorize` - OAuth 2.0 authorization endpoint
- `POST /token` - Token exchange endpoint
- `GET /jwks` - JSON Web Key Set endpoint
- `POST /sign` - Token signing endpoint
- `GET /.well-known/openid-configuration` - OIDC discovery endpoint

## Application Environment variables

For local development some environment variables can to be added to a `.env.local` file at the root of the project, (this will be ignored by Git). These will then be picked up by Convict in [src/config/config.js](src/config/config.js) when you start the app using `npm run dev`

See .env.template for details of the minimum variables required for at least the BTMS Portal Frontend to work with this Entra Stub.

## Environment variables (For Docker tests)

```
STUB_EXTERNAL_URL = URL that is used to redirect to the Stub UI
STUB_INTERNAL_URL = URL that is used by calling service directly (via backend / HTTP calls)
CALLBACK_BTMS_URL = Base URL for the BTMS Frontend Application
```

Override them as needed (e.g. Docker, or in environments).

## Generate a token

```sh
curl -H 'Content-Type: application/json' -d '{"clientId":"THE CLIENT ID CONFIGURED IN env.local","username":"admin@btms.test"}' http://localhost:3010/sign
```

## Docker

### Development

```bash
docker build --target development --tag trade-imports-entra-stub:dev .
docker run -p 3010:3010 trade-imports-entra-stub:dev
```

### Production

```bash
docker build --tag trade-imports-entra-stub .
docker run -p 3010:3010 trade-imports-entra-stub
```

### With Docker Compose

```bash
docker compose up --build -d
```

## Licence

THIS INFORMATION IS LICENSED UNDER THE CONDITIONS OF THE OPEN GOVERNMENT LICENCE found at:

<http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3>

The following attribution statement MUST be cited in your products and applications when using this information.

> Contains public sector information licensed under the Open Government license v3

### About the licence

The Open Government Licence (OGL) was developed by the Controller of Her Majesty's Stationery Office (HMSO) to enable
information providers in the public sector to license the use and re-use of their information under a common open
licence.

It is designed to encourage use and re-use of information freely and flexibly, with only a few conditions.
