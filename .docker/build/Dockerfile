FROM eclipse-temurin:21-jre
WORKDIR /mendix
COPY ./app ./app
COPY ./bin ./bin
COPY ./etc ./etc
COPY ./lib ./lib
ENV MX_LOG_LEVEL=info
EXPOSE 8080 8090
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD curl -f http://localhost:8080/ || exit 1
CMD ["./bin/start"]
