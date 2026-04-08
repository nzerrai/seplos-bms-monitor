import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

class WebSocketService {
  constructor() {
    this.stompClient = null;
    this.connected = false;
    this.callbacks = [];
  }

  connect(onMessageReceived, deviceId = 'SEPLOS-001') {
    const socket = new SockJS('http://localhost:8082/ws');

    this.stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => {
        console.log('STOMP:', str);
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: (frame) => {
        console.log('✅ Connecté au WebSocket:', frame);
        this.connected = true;

        // S'abonne au topic spécifique du device
        const topic = `/topic/bms/${deviceId}`;
        this.stompClient.subscribe(topic, (message) => {
          const data = JSON.parse(message.body);
          onMessageReceived(data);

          // Appelle tous les callbacks enregistrés
          this.callbacks.forEach(callback => callback(data));
        });
      },
      onStompError: (frame) => {
        console.error('❌ Erreur STOMP:', frame);
        this.connected = false;
      },
      onWebSocketClose: () => {
        console.warn('⚠️  WebSocket fermé - reconnexion automatique...');
        this.connected = false;
      }
    });

    this.stompClient.activate();
  }

  disconnect() {
    if (this.stompClient !== null && this.connected) {
      this.stompClient.deactivate();
      this.connected = false;
      console.log('🔌 Déconnecté du WebSocket');
    }
  }

  addCallback(callback) {
    this.callbacks.push(callback);
  }

  removeCallback(callback) {
    this.callbacks = this.callbacks.filter(cb => cb !== callback);
  }

  isConnected() {
    return this.connected;
  }
}

const websocketService = new WebSocketService();
export default websocketService;
