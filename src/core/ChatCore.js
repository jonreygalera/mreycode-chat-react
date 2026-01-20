import { create } from "apisauce";

export default class ChatCore {
  clientId;
  url;
  apiKey;
  messengerId;
  messengerId;
  settings;
  
  constructor(clientId, url, apiKey, messengerId, settings)
  {
    this.clientId = clientId;
    this.url = url;
    this.apiKey = apiKey;
    this.messengerId = messengerId;
    this.settings = settings;

    this.checkOAuthConfig();
    this.api = create({
      baseURL: url,
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-ChatAPI-Key': apiKey,
        'X-ChatClient-ID': clientId,
      },
    });
  }

  checkOAuthConfig()
  {
    if(
      this.isBlank(this.clientId) ||
      this.isBlank(this.apiKey) ||
      this.isBlank(this.url) ||
      this.isBlank(this.messengerId) ||
      this.isBlank(this.settings)
    ) throw ('Error: Chat config (clientId, apiKey, url, messengerId, settings) is required.');

    if(!this.isJSON(this.settings)) throw 'settings must be a JSON object.';

    return false;
  }

  isBlank(str) {
    return (!str || /^\s*$/.test(str));
  }

  isJSON(variable) {
    return typeof variable === 'object' && variable !== null;
  }

}