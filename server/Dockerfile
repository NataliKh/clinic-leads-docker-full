FROM node:22-bookworm

WORKDIR /app
COPY package*.json ./
# If lock exists, use ci; otherwise install
RUN [ -f package-lock.json ] && npm ci || npm install
COPY . .

EXPOSE 4000
CMD ["npm", "run", "start"]
