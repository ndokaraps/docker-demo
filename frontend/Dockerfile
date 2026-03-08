# Stage 1: Build the Vue app
# We need Node.js to build the Vue app into static files.
# This stage will NOT exist in the final image.
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files first to leverage Docker layer caching
COPY package*.json ./
RUN npm ci

# Copy the rest of the source and build for production
# Output goes to /app/dist
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
# The final image is just Nginx + the built static files.
# No Node.js, no source code, no node_modules — extremely lightweight.
FROM nginx:alpine AS runner

# Copy only the built static files from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Use our custom Nginx config which also handles API proxying to the backend
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]