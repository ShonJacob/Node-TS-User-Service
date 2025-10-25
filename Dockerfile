# -------------------------------
# Dockerfile (dev, test, prod)
# -------------------------------
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Install bash and netcat and mysql client for wait-for-db.sh
RUN apk add --no-cache bash netcat-openbsd mysql-client


# Copy package files and install dependencies
COPY package*.json ./
# Install all dependencies for dev/test; in production we'll build with --production
RUN npm install

# Only for production: build TS to JS
RUN if [ "$NODE_ENV" = "production" ]; then npm run build; fi

# Copy source code
COPY . .

# Copy wait-for-db.sh and make it executable
# COPY wait-for-db.sh ./
# RUN chmod +x wait-for-db.sh

COPY entrypoint.sh ./
RUN chmod +x entrypoint.sh


# Expose the app port
EXPOSE 3000

# Default CMD: run wait-for-db and then appropriate npm script based on NODE_ENV
# -------------------------------
# Dockerfile CMD (fixed)
# -------------------------------
# CMD ["./wait-for-db.sh"]

ENTRYPOINT ["./entrypoint.sh"]


