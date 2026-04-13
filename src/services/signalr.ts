import * as signalR from '@microsoft/signalr';
import { getAuthToken } from './auth';

let connection: signalR.HubConnection | null = null;
let heartbeatInterval: NodeJS.Timeout | null = null;

export const initializeSignalRConnection = async (): Promise<signalR.HubConnection> => {
  if (connection && connection.state === signalR.HubConnectionState.Connected) {
    console.log('SignalR already connected');
    return connection;
  }

  if (connection && connection.state === signalR.HubConnectionState.Connecting) {
    console.log('SignalR already connecting');
    return connection;
  }

  connection = new signalR.HubConnectionBuilder()
    .withUrl('https://localhost:7089/chat-hub', {
      accessTokenFactory: () => {
        const token = getAuthToken();
        return token || '';
      }
    })
    .withAutomaticReconnect()
    .build();

      // Restart heartbeat on reconnect
  connection.onreconnected(() => {
    console.log('SignalR Reconnected');
    startHeartbeat();
  });

    connection.onclose(() => {
    stopHeartbeat();
  });

  try {
    await connection.start();
    console.log('SignalR Connected');
    startHeartbeat();
  } catch (err) {
    console.error('SignalR connection error:', err);
    throw err;
  }

  return connection;
};

export const getSignalRConnection = (): signalR.HubConnection | null => {
  return connection;
};

export const disconnectSignalR = async (): Promise<void> => {
  if (connection) {
    try {
      await connection.stop();
      console.log('SignalR Disconnected');
    } catch (err) {
      console.error('Error disconnecting SignalR:', err);
    }
    connection = null;
  }
};

export const isSignalRConnected = (): boolean => {
  return connection !== null && connection.state === signalR.HubConnectionState.Connected;
};

function startHeartbeat(): void {
  stopHeartbeat(); // Clear any existing interval first
  heartbeatInterval = setInterval(() => {
    if (connection?.state === signalR.HubConnectionState.Connected) {
      connection.invoke('HeartBeat').catch((err) => {
        console.error('Heartbeat failed:', err);
      });
    }
  }, 30000); // Every 30 seconds — well before the 60s Redis TTL
}

function stopHeartbeat(): void {
  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
  }
}

