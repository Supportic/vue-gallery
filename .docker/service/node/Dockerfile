ARG NODE_VER=26.3-alpine
FROM node:${NODE_VER} AS base
LABEL autodelete="true"

USER root

RUN apk --no-cache add curl bash

# setup User
ARG UID=1000
ARG GID=$UID
ARG UNAME=docker
ARG GNAME=${UNAME}
ENV HOME="/home/${UNAME}"

# kick out node user
RUN deluser --remove-home node \
  && addgroup -g "${GID}" "${GNAME}" \
  && adduser -u "${UID}" -G "${GNAME}" -s /bin/sh -D "${UNAME}" \
  # shell prompt
  && printf "\nPS1=\"\u@\h:\w# \"\nalias ll=\"ls -la\"" >> "${HOME}/.bashrc" \
  && chown -R "${UID}:${GID}" /usr/local/lib/node_modules \
  && mkdir -p "$HOME/.cache" && chown -R "${UID}:${GID}" "$HOME/.cache"

# exec npm as user
# https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md#global-npm-dependencies
ENV NPM_CONFIG_PREFIX="/home/${UNAME}/.npm-global"
ENV NPM_CONFIG_CACHE="${HOME}/.cache"
ENV PATH="${PATH}:${NPM_CONFIG_PREFIX}/bin"

USER ${UID}
WORKDIR /app

RUN npm install -g npm@latest yarn pnpm

FROM base AS develop

ENV NODE_ENV=development

RUN npm install -g nodemon @types/node

ENTRYPOINT [ "sh" ]

FROM base AS prod

ENV NODE_ENV=production
