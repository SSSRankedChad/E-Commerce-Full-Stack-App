import API from './client.js';

export const getUser = async (userId) => {
  try {
    return await API.get(`/api/users/${userId}`);
  } catch (err) {
    throw err;
  }
}


export const userUpdate = async (userId, userProfile) => {
  try {
    return await API.put(`/api/users/${userId}`, userProfile);
  } catch (err) {
    throw err;
  }
}
