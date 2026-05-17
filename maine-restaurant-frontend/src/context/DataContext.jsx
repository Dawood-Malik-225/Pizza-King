import { createContext, useContext, useState, useEffect } from 'react';
import { menuService } from '../services';
import { ALL_MENU_ITEMS } from '../utils/constants';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await menuService.getAll();
      if (res.data?.items?.length > 0) {
        setMenuItems(res.data.items);
      } else {
        setMenuItems(ALL_MENU_ITEMS);
      }
    } catch (err) {
      setMenuItems(ALL_MENU_ITEMS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const value = {
    menuItems,
    loading,
    error,
    refetch: fetchMenuItems
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};