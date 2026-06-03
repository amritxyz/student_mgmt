# Elysia with Bun runtime

## Getting Started
To get started with this template, simply paste this command into your terminal:
```bash
bun create elysia ./elysia-example
```

## Development
To start the development server run:
```bash
bun run dev
```

## Database
To create database:
```bash
bunx sequelize-cli db:create
```

To run migrations:
```bash
bunx sequelize-cli db:migrate
```

To run all seeds:
```bash
bunx sequelize-cli db:seed:all
```

## Tips
To create migrations:
```bash
bunx sequelize-cli migration:generate --name create-user
```

To create seed:
```bash
bunx sequelize-cli seed:generate --name demo-user
```

To undo all migrations
```bash
bunx sequelize-cli db:migrate:undo:all
```

Open http://localhost:3000/ with your browser to see the result.
