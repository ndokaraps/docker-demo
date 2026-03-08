# Stage 1: Install dependencies
# We use a separate stage just for installing deps.
# This keeps the final image clean - no build tools, no cache.
FROM node:20-alpine AS deps
WORKDIR /app

# Copy package files first - before the rest of the source code.
# This is intentional: Docker caches each layer separately.
# As long as package.json doesn't change, this layer is reused on rebuild.
COPY package*.json ./
RUN npm ci --only=production

# Stage 2: Production image
# Fresh base image - we copy only what we need from the deps stage.
# The final image never contains npm cache, dev dependencies, or build tools.
FROM node:20-alpine AS runner
WORKDIR /app

# Copy only the installed node_modules from the previous stage
COPY --from=deps /app/node_modules ./node_modules

# Copy application source code
COPY src ./src
COPY package.json ./

# Tell Node.js we're in production mode
ENV NODE_ENV=production

# Document that this container listens on port 3000
EXPOSE 3000

# Run as non-root user for security — node user is built into the base image
USER node

CMD ["node", "src/index.js"]