import ChatCore from "./ChatCore";

export default class ChatApi extends ChatCore{
  
  constructor(clientId, url, apiKey, messengerId, settings)
  {
    super(clientId, url, apiKey, messengerId, settings);
  }

  bearerToken(bearerToken)
  { 
    this.api.setHeader('Authorization', `Bearer ${bearerToken}`)
    return this;
  }

  initializeChat()
  {
    return this.api.post('/api/v2/chat/initialize', {
      messenger_id: this.messengerId,
      client_id: this.clientId,
      settings: JSON.stringify(this.settings)
    });
  }

  retrieveConversation()
  {
    return this.api.get('/api/v1/conversation/retrieve');
  }

  saveConversation(params)
  {
    return this.api.post('/api/v1/conversation/save', params);
  }
}