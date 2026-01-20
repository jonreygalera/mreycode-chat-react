import { create } from 'apisauce';
import envConfig  from './../config/envConfig';

const apiSauce = create({
  baseURL: envConfig.CHAT_API_URL,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
  },
});


export const bearerToken = (accessToken) => apiSauce.setHeader('Authorization', `Bearer ${accessToken}`);
export const setHeader = (name, value) => apiSauce.setHeader(name, value);

// POST Initialization
export const initializeChatAccess = (params) => apiSauce.post(`/api/v1/chat/initialize`, params);
export const authMessenger = () => apiSauce.get('/chat/messenger');
export const saveConversation = (params) => apiSauce.post(`/api/v1/conversation/save`, params);
export const retrieveConversation = () => apiSauce.get(`/api/v1/conversation/retrieve`);

//Chat Settings
export const fetchLanguages = () => apiSauce.get('/api/v1/language');
export const fetchSettings = () => apiSauce.get('/api/v1/setting');
export const updateSetting = (slug) => apiSauce.get(`/api/v1/setting/update/${slug}`);
export const fetchMessages = (params) => apiSauce.get('/api/v1/message', params);
export const deleteMessages = (messageId) => apiSauce.delete(`/api/v1/message/delete/${messageId}`);
export const createMessage = (params) => apiSauce.post('/api/v1/message/create', params);
export const uploadMessages = (params) => apiSauce.post('/api/v1/message/upload-csv', params);

export default apiSauce;