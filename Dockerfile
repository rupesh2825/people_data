# Use official Node.js LTS image for build and runtime
FROM node:20-alpine AS base
WORKDIR /usr/src/app

# Install app dependencies
COPY package.json package-lock.json* ./
RUN npm install --production

# Copy application source
COPY . .

# Expose the port the app listens on
EXPOSE 3000

# Set the default command
CMD ["npm", "start"]
