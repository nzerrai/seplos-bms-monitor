package com.seplos.bms.mqtt;

import lombok.extern.slf4j.Slf4j;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.integration.annotation.ServiceActivator;
import org.springframework.integration.channel.DirectChannel;
import org.springframework.integration.mqtt.core.DefaultMqttPahoClientFactory;
import org.springframework.integration.mqtt.core.MqttPahoClientFactory;
import org.springframework.integration.mqtt.inbound.MqttPahoMessageDrivenChannelAdapter;
import org.springframework.integration.mqtt.support.DefaultPahoMessageConverter;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.MessageHandler;

import jakarta.annotation.PostConstruct;
import java.net.InetSocketAddress;
import java.net.Socket;

/**
 * Configuration du client MQTT avec gestion robuste des erreurs de connexion
 */
@Slf4j
@Configuration
public class MqttConfig {

    @Value("${mqtt.broker.url:tcp://vzbenslimane.servehttp.com:1883}")
    private String brokerUrl;

    @Value("${mqtt.client.id:seplos-bms-client}")
    private String clientId;

    @Value("${mqtt.username:seplos}")
    private String username;

    @Value("${mqtt.password:seplos}")
    private String password;

    @Value("${mqtt.topic:seplos/bms/#}")
    private String topic;

    private boolean brokerAvailable = false;

    @PostConstruct
    public void checkBrokerAvailability() {
        // Extraire host et port de l'URL
        String hostPort = brokerUrl.replace("tcp://", "").replace("ssl://", "");
        String[] parts = hostPort.split(":");
        String host = parts[0];
        int port = parts.length > 1 ? Integer.parseInt(parts[1]) : 1883;

        log.info("🔍 Vérification de la disponibilité du broker MQTT: {}:{}", host, port);

        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress(host, port), 5000);
            brokerAvailable = true;
            log.info("✅ Broker MQTT accessible: {}:{}", host, port);
        } catch (Exception e) {
            brokerAvailable = false;
            log.warn("⚠️ Broker MQTT non accessible: {}:{} - {}", host, port, e.getMessage());
            log.warn("⚠️ L'application fonctionnera sans connexion MQTT. Utilisez l'API REST pour injecter des données.");
        }
    }

    @Bean
    public MqttPahoClientFactory mqttClientFactory() {
        DefaultMqttPahoClientFactory factory = new DefaultMqttPahoClientFactory();
        MqttConnectOptions options = new MqttConnectOptions();

        options.setServerURIs(new String[]{brokerUrl});
        options.setUserName(username);
        options.setPassword(password.toCharArray());
        options.setCleanSession(true);
        options.setAutomaticReconnect(true);
        options.setConnectionTimeout(5);
        options.setKeepAliveInterval(60);
        options.setMaxReconnectDelay(60000); // Reconnexion toutes les 60s max

        log.info("🔧 Configuration MQTT: broker={}, clientId={}, topic={}",
                brokerUrl, clientId, topic);

        factory.setConnectionOptions(options);
        return factory;
    }

    @Bean
    public MessageChannel mqttInputChannel() {
        return new DirectChannel();
    }

    @Bean
    public MqttPahoMessageDrivenChannelAdapter mqttInbound(MqttRealtimeService realtimeService) {
        MqttPahoMessageDrivenChannelAdapter adapter =
            new MqttPahoMessageDrivenChannelAdapter(
                brokerUrl,
                clientId,
                mqttClientFactory(),
                topic  // seplos/bms/# pour écouter tous les sous-topics
            );

        // Ne démarrer automatiquement que si le broker est disponible
        adapter.setAutoStartup(brokerAvailable);

        if (brokerAvailable) {
            log.info("📡 MQTT Adapter configuré et démarré - Topic wildcard: {}", topic);
        } else {
            log.info("📡 MQTT Adapter configuré mais non démarré (broker non disponible)");
        }

        adapter.setCompletionTimeout(5000);
        adapter.setConverter(new DefaultPahoMessageConverter());
        adapter.setQos(1);
        adapter.setOutputChannel(mqttInputChannel());
        // La reconnexion automatique est gérée par MqttConnectOptions.setAutomaticReconnect(true)

        return adapter;
    }

    @Bean
    @ServiceActivator(inputChannel = "mqttInputChannel")
    public MessageHandler handler(MqttRealtimeService realtimeService) {
        return realtimeService;
    }

    /**
     * @return true si le broker MQTT est accessible
     */
    public boolean isBrokerAvailable() {
        return brokerAvailable;
    }
}
