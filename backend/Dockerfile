# Stage 1: Build
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app

# Copier les fichiers de configuration Maven
COPY pom.xml .
RUN mvn dependency:go-offline

# Copier le code source et builder
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Runtime
FROM eclipse-temurin:17-jre
WORKDIR /app

# Créer un utilisateur non-root
RUN groupadd -r spring && useradd -r -g spring spring

# Copier le JAR depuis le stage de build
COPY --from=build /app/target/bms-monitor-*.jar app.jar

# Créer le répertoire data et donner les permissions
RUN mkdir -p /app/data && chown -R spring:spring /app

USER spring:spring

# Exposer le port
EXPOSE 8081

# Variables d'environnement avec valeurs par défaut
ENV SPRING_PROFILES_ACTIVE=prod
ENV MQTT_BROKER_URL=tcp://mqtt-broker:1883
ENV MQTT_TOPIC=seplos/#

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:8081/actuator/health || exit 1

# Démarrer l'application
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
