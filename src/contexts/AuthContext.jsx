import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../configs/supabase"; // Adjust the import path as necessary
//  // Import Firebase Auth method for auth state change

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  

    
  const fetchSession = async() => {
    const {data:{session}} = await supabase.auth.getSession()
  
    setUser(session?.user ?? null)
    setLoading(false)
  }


  

  useEffect(() => {
    fetchSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      
     
    })

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
