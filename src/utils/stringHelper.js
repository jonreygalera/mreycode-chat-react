export const stringToJSON = (data, key = null, defaultValue = '') => {
  const parsedData = JSON.parse(data);
  return key ? (parsedData[key] ?? defaultValue) : parsedData;
};