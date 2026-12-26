FROM node:alpine AS builder
WORKDIR '/app'
# The image has no git, so the build cannot find the commit it is made from by itself.
ARG PARAMORPH_SOURCE_COMMIT=""
ENV PARAMORPH_SOURCE_COMMIT=$PARAMORPH_SOURCE_COMMIT
COPY . .
RUN npm install && npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
