# Deployment Guide

This guide describes how to run and deploy the AuraStore e-commerce application using Docker, Docker Compose, and Render.

---

## 1. Local Production Deployment via Docker

The application utilizes a multi-stage `Dockerfile`:
- **Stage 1 (Builder)**: `node:20-alpine` runs `npm ci` and `npm run build` to output optimized static HTML, CSS, and JS bundles.
- **Stage 2 (Production)**: `nginx:alpine` hosts the compiled static files with gzip compression and client-side single page routing.

### Quick Start with Docker Compose:
```bash
# Build the production image and start container on port 8080
docker-compose up -d --build

# Inspect container status
docker-compose ps

# View live Nginx access and error logs
docker-compose logs -f web

# Stop container
docker-compose down
```

Visit the application at: **`http://localhost:8080`**.

---

## 2. Cloud Deployment on Render

You can deploy this application on Render using either of two official approaches:

### Method A: Render Static Site (Recommended & Fastest)

1. **Create Service**:
   - Log in to your [Render Dashboard](https://dashboard.render.com/).
   - Click **New +** and select **Static Site**.
2. **Connect Repository**:
   - Connect your GitHub repository: `chdsssbaba/E-commerce-Product-Listing-Page`.
3. **Configure Settings**:
   - **Name**: `aurastore-ecommerce`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. **Environment Variables**:
   - `VITE_API_URL`: `https://fakestoreapi.com/products`
5. **SPA Routing Rule (Important)**:
   - Go to **Redirects/Rewrites** in your Render service settings.
   - Add Rewrite:
     - Source: `/*`
     - Destination: `/index.html`
     - Action: `Rewrite`
6. Click **Create Static Site**.

---

### Method B: Render Web Service via Docker

1. Click **New +** and select **Web Service**.
2. Select your repository `chdsssbaba/E-commerce-Product-Listing-Page`.
3. Set **Environment** to **Docker**.
4. Render will automatically detect the root `Dockerfile` and build the container using Nginx.
5. Set the Port to `80`.
6. Click **Deploy Web Service**.

---

## 3. Troubleshooting Common Deployment Issues

| Issue | Cause | Resolution |
|-------|-------|------------|
| 404 on page reload | SPA routing missing on server | Ensure `try_files $uri $uri/ /index.html;` is present in `nginx.conf`, or configure Render rewrite rule `/*` -> `/index.html`. |
| Blank page after build | Incorrect base URL | Ensure `base: '/'` is set in `vite.config.js`. |
| Port conflict on 8080 | Host port 8080 already taken | Modify `docker-compose.yml` to bind another port (e.g., `8090:80`). |
