#!/bin/sh
set -e

# Em produção, a melhor prática é não rodar migrações automaticamente no entrypoint 
# do container da aplicação web para evitar race conditions ou dependência do CLI completo.

echo "Starting CMS application..."
exec bun server.js
