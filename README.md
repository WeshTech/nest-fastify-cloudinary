<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  A minimal NestJS starter with <strong>Cloudinary</strong> file upload support and the <strong>Fastify</strong> adapter pre-configured — ready to clone and build on.
</p>

---

## What's Included

- **NestJS** — progressive Node.js framework
- **Fastify Adapter** — high-performance HTTP adapter replacing the default Express
- **Cloudinary** — cloud-based file upload service pre-wired via a dedicated service and config
- **Multipart/File Upload** — `@fastify/multipart` configured for handling file streams via Multer-compatible interface
- **Environment Config** — Cloudinary credentials managed via `.env` and a typed config file

---

## Getting Started

### 1. Clone & Install

```bash
git clone <https://github.com/WeshTech/nest-fastify-cloudinary.git>
cd <nest-fastify-cloudinary>
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root of the project:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

You can find these values in your [Cloudinary Dashboard](https://cloudinary.com/console).

### 3. Run the Project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

---

## Running Tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

---

## Requirements

- Node.js >= 16
- A free or paid [Cloudinary account](https://cloudinary.com/users/register/free)

---

## License

This project is [MIT licensed](LICENSE).
