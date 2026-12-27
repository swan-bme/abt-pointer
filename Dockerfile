# Frontend container for Cloud Run. From the repo root: npm run deploy:run

# --- Build: Vite bakes VITE_* values into the bundle here, from .env.production.
FROM node:22-alpine AS build
WORKDIR /app

# The generated SQL Connect SDK is a file: dependency, so it must exist before npm ci.
COPY package.json package-lock.json ./
COPY src/dataconnect-generated ./src/dataconnect-generated
RUN npm ci

COPY . .
# Never ship a bundle that points at the local emulators.
ENV VITE_USE_EMULATORS=false
RUN npm run build

# --- Serve: nginx on Cloud Run's $PORT.
FROM nginx:1.27-alpine
ENV PORT=8080
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
