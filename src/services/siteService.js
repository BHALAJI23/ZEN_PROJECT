import api from './api';

export const siteService = {
  listSites: async () => {
    const res = await api.get('/sites');
    return res.data;
  },

  uploadSite: async ({ projectName, file }, onProgress) => {
    const formData = new FormData();
    formData.append('projectName', projectName);
    formData.append('file', file);

    const res = await api.post('/sites/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (e) => {
        if (onProgress && e.total) {
          const percent = Math.round((e.loaded * 100) / e.total);
          onProgress(percent);
        }
      },
    });
    return res.data;
  },

  deleteSite: async (projectName) => {
    const res = await api.delete(`/sites/${projectName}`);
    return res.data;
  },

  getPublicSites: async () => {
    const res = await api.get('/sites/public');
    return res.data;
  },
};
