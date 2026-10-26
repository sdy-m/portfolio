# Stage 1: Build the JAR with Maven
FROM eclipse-temurin:25-jdk-noble AS builder
WORKDIR /app

# Copy Maven wrapper and pom.xml to cache dependencies
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw dependency:go-offline -B

# Copy application source and build the JAR
COPY src ./src
RUN ./mvnw clean package -DskipTests -B

# Stage 2: Lightweight runtime image
FROM eclipse-temurin:25-jre-noble
WORKDIR /app

# Provide wget for the Compose health check.
RUN apt-get update \
    && apt-get install -y --no-install-recommends wget \
    && rm -rf /var/lib/apt/lists/*

# Create a non-privileged user for security
RUN groupadd -r appuser && useradd -r -g appuser appuser

# Copy the built jar from builder
COPY --from=builder /app/target/*.jar app.jar

# Give permissions to the non-privileged user
RUN chown -R appuser:appuser /app
USER appuser

# Expose default Spring Boot port
EXPOSE 8080

# Run with tuned JVM memory flags suitable for 1GB - 2GB VPS
ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]
