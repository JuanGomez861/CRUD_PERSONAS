FROM node:24-slim

RUN apt-get update && apt-get install -y \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Usar el usuario node que viene incluido en la imagen
USER node

WORKDIR /workspace