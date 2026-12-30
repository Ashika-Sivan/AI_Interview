# start with a small computer that has Node
FROM node:24-alpine
# work inside this folder
WORKDIR /app
# copy the list of libraries, then install them
COPY package*.json ./
RUN npm install
# copy your code
COPY . .
# the service uses this port
EXPOSE 4000
# run this when the box starts
CMD ["node", "ai.js"]