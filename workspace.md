## step to setup postgres with prisma

#### Prisma Terms

- migrations : migrate schema which is in prisma format to row sql format
- generate : generate type safe queries
- client : it auto generate query builder that lets us talk to database in ts
- adapter: it means how should a db connect to prisma

### Starting a project

**Install Dependencies with ts**

```
pnpm add express @prisma/client pg dotenv

pnpm add -D typescript tsx nodemon @types/node @types/express prisma
```

**Build the TS and Prisma**

```
 pnpm tsc --init
 pnpm prisma init --datasource-provider postgresql
```

**Run Prisma commands**

```
 pnpm prisma generate
 pnpm dlx prisma migrate dev
 pnpm dlx prisma db pull
 pnpm prisma studio
```

#### When to use these Commands

- generate command when you want to genrate a type safe primsa client in `.generate` file - only once
- migrate command when add a new models
- pull command when pulling an exitsing db, it use to introspect the db
- studio command when you want to look you database from _prisma studio_

---

**Set the**
`"type":"module"`
**, Latest ESM and Auto Reload Using tsx**

_package.json_

```json
"type": "module",
"script": {
  "dev": "tsx watch src/index.ts"
}
```

_tsconfig.ts_

```json
{
    "compilerOptions": {
    "module": "nodenext",
    "target": "ES2022",
    "moduleResolution": "NodeNext",
    "strict": true,
    "types": ["node"],

    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "sourceMap": true,
    "skipLibCheck": true

    "declaration": true,
    "declarationMap": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
  }
}
```

### Setup the following files

_prisma/schema.prisma_

#### define prisma models, generate path, provide prisma-client and postgres

```json
generator client {
provider = "prisma-client"
output = "./generated"
}

datasource db {
provider = "postgresql"
}

model User {
id Int @id @default(autoincrement())
email String @unique
name String?
posts Post[]
}
model Post {
id Int @id @default(autoincrement())
title String
published Boolean @default(false)
author User? @relation(fields: [authorId], references: [id])
authorId Int?
}
```

### Things to Check

1.  provider is prisma-client

2.  the output of the models should be in ./generated directory (just in same directory where we have this file)

3.  db provider is postgresql

_prisma.config.ts_

#### This is to config the prisma, set the path and connect with database string

```json
import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
schema: 'prisma/schema.prisma',
migrations: {
path: 'prisma/migrations',
},
datasource: {
// url: process.env['DATABASE_URL'],
url: env('DATABASE_URL'),
},
});
```

### This to Check

1.  check schema path and migration path, i suggest put all the files in prisma folder in the root as it is easy to look around

2.  check the .env file, it should be : `DATABASE_URL="postgres://username:password@host:port/dbname"`

_src/lib/prisma.ts_

connectdatabase with prisma client using adapters

```js
import 'dotenv/config';

import { PrismaClient } from '../../prisma/generated/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
export const prisma = new PrismaClient({ adapter });
```

### Thing to Check

1.  import prisma client from "...generated/clinet" path not with any other
2.  make sure to install PrismaPg adapter (this is use to establish the connect with database)
3.  connect prisma client with adapter and adabter with db url

---

**_What is Adapters?_**

`Adapter runs the database on edge environments best for Running in edge environments (Cloudflare Workers, Vercel Edge), also it be use for connection pooler like
PgBouncer or Neon or for serverless postgres like neon or subabase it reduces Prisma engine binaries and it isadvanced connection handling`

---

_index.ts_

#### Main File to Perform CRUD

```js
import { prisma } from './lib/prisma.js';

const addUser = async () => {
try {
const user = await prisma.user.create({
  data: {
   email: 'alice4@example.com',
      name: 'alice',
      posts: {
          create: {
            title: 'Hello World ',
            },
        },
  });
  return user;

  } catch (error) {
    console.log(error);
    return { error: error };
  }
};

const getUsers = async () => {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
    });
    return users;

    } catch (error) {
      console.log(error);
      return { error: error };
    }
  };

const user = await addUser();
console.log({ 'create users': user });

const users = await getUsers();
console.log({ 'fethcing users': users });
```
