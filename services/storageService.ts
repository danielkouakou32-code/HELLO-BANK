
export interface CapturedData {
  id: string;
  type: 'LOGIN_STEP_1' | 'LOGIN_COMPLETE' | 'INTEREST' | 'RECRUITMENT_APPLICATION';
  timestamp: string;
  details: any;
}

const STORAGE_KEY = 'hellobank_captured_db';

export const storageService = {
  saveData: (type: 'LOGIN_STEP_1' | 'LOGIN_COMPLETE' | 'INTEREST' | 'RECRUITMENT_APPLICATION', details: any) => {
    const existingData: CapturedData[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const newData: CapturedData = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      timestamp: new Date().toLocaleString('fr-FR'),
      details
    };
    const updatedData = [newData, ...existingData];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    console.log('Donnée sauvegardée en base :', newData);
  },

  getAllData: (): CapturedData[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  },

  clearData: () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  }
};
