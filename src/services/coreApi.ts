export async function sendCommandToCore(transcript: string) {
  try {
    const response = await fetch('/api/v1/command', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ transcript, clientId: 'user_123' })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error("Error sending command to CORE:", error);
    throw error;
  }
}
