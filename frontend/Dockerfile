FROM node:22-slim

# Install pnpm globally
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy lockfile and package.json
COPY pnpm-lock.yaml package.json ./

# Install dependencies
RUN pnpm install

COPY . .

# Expose Vite port
EXPOSE 5173

# Run with --host to allow Docker networking
CMD ["pnpm", "run", "dev", "--host"]