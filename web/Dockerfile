FROM node:22-bookworm

WORKDIR /app
COPY package*.json ./
# install dev deps so vite is available
RUN [ -f package-lock.json ] && npm ci || npm install --include=dev
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
