
import React, { useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "./App_Context.jsx";

const App_State = (props) => {
  const url = "http://localhost:3000/api";

 
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [recipe, setrecipe] = useState([]);
  const [savedRecipe, setsavedRecipe] = useState([]);
  const [user, setuser] = useState(null);
  const [userId, setuserId] = useState("");
  const [userRecipe, setuserRecipe] = useState([]);
  const [isAuthenticated, setisAuthenticated] = useState(Boolean(localStorage.getItem("token")));
  const [reload, setreload] = useState(false);

 
  const buildHeaders = (includeAuth = false) => {
    const headers = { "Content-Type": "application/json" };
    if (includeAuth && token) {
      headers["Auth"] = token; 
      headers["Authorization"] = `Bearer ${token}`; 
    }
    return headers;
  };

 
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const api = await axios.get(`${url}/`, {
          headers: buildHeaders(false),
          withCredentials: true,
        });
        setrecipe(api.data.recipe || []);
      } catch (err) {
        console.error("fetchRecipe error:", err?.response?.data || err.message);
      }
    };

    fetchRecipe();

    if (token) {
      
      profile();
    } else {
   
      setuser(null);
      setuserId("");
      setsavedRecipe([]);
      setuserRecipe([]);
    }
   
  }, [token, reload]);


  useEffect(() => {
    if (userId) {
      recipeByUser(userId);
      getSavedRecipeById(userId);
    } else {
      setsavedRecipe([]);
      setuserRecipe([]);
    }
    
  }, [userId, reload]);

 
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      setisAuthenticated(true);
    } else {
      localStorage.removeItem("token");
      setisAuthenticated(false);
    }
  }, [token]);

 

 
  const register = async (name, gmail, password) => {
    try {
      const api = await axios.post(
        `${url}/register`,
        { name, gmail, password },
        {
          headers: buildHeaders(false),
          withCredentials: true,
        }
      );
      return api;
    } catch (err) {
      console.error("register error:", err?.response?.data || err.message);
      throw err;
    }
  };

 
  const login = async (gmail, password) => {
    try {
      const api = await axios.post(
        `${url}/login`,
        { gmail, password },
        {
          headers: buildHeaders(false),
          withCredentials: true,
        }
      );
      const newToken = api.data.token;
      if (newToken) {
        setToken(newToken);
        setisAuthenticated(true);
      }
      return api;
    } catch (err) {
      console.error("login error:", err?.response?.data || err.message);
      throw err;
    }
  };


  const addRecipe = async (
    title,
    ist,
    ing1,
    ing2,
    ing3,
    ing4,
    qty1,
    qty2,
    qty3,
    qty4,
    imgurl
  ) => {
    try {
      const api = await axios.post(
        `${url}/add`,
        {
          title,
          ist,
          ing1,
          ing2,
          ing3,
          ing4,
          qty1,
          qty2,
          qty3,
          qty4,
          imgurl,
        },
        {
          headers: buildHeaders(true),
          withCredentials: true,
        }
      );
      
      setreload((r) => !r);
      return api;
    } catch (err) {
      console.error("addRecipe error:", err?.response?.data || err.message);
      throw err;
    }
  };

 
  const getRecipeById = async (id) => {
    try {
      const api = await axios.get(`${url}/${id}`, {
        headers: buildHeaders(false),
        withCredentials: true,
      });
      return api;
    } catch (err) {
      console.error("getRecipeById error:", err?.response?.data || err.message);
      throw err;
    }
  };


  const savedRecipeById = async (id) => {
    try {
      const api = await axios.post(
        `${url}/${id}`,
        {},
        {
          headers: buildHeaders(true),
          withCredentials: true,
        }
      );
     
      setreload((r) => !r);
      return api;
    } catch (err) {
      console.error("savedRecipeById error:", err?.response?.data || err.message);
      throw err;
    }
  };

  
  const getSavedRecipeById = async (forUserId) => {
    try {
      
      if (!forUserId && !token) {
        setsavedRecipe([]);
        return;
      }

      const api = await axios.get(`${url}/saved`, {
        headers: buildHeaders(!!token),
        withCredentials: true,
      });

      const items = api?.data?.recipe ?? api?.data ?? [];

      
      const uid = forUserId || userId || api?.data?.user?._id || "";

  
      if (!uid) {
        if (token) {
          setsavedRecipe(Array.isArray(items) ? items : []);
        } else {
          setsavedRecipe([]);
        }
        return;
      }

    
      const filtered = (Array.isArray(items) ? items : []).filter((it) => {
        if (!it) return false;

      
        if (typeof it.user === "string" && it.user === uid) return true;
        if (typeof it.userId === "string" && it.userId === uid) return true;
        if (typeof it.savedBy === "string" && it.savedBy === uid) return true;

    
        if (it.recipe && typeof it.recipe === "object") {
          if (it.recipe.owner === uid) return true;
          if (it.recipe.user === uid) return true;
          if (it.recipe.createdBy === uid) return true;
          if (typeof it.user === "string" && it.user === uid) return true;
        }

    
        if (it._id) {
          if (it.owner === uid || it.createdBy === uid || it.user === uid) return true;
          if (Array.isArray(it.savedBy) && it.savedBy.includes(uid)) return true;
          if (Array.isArray(it.savedUsers) && it.savedUsers.includes(uid)) return true;
        }

        return false;
      });

      setsavedRecipe(filtered.length > 0 ? filtered : (Array.isArray(items) ? items : []));
    } catch (err) {
      console.error("getSavedRecipeById error:", err?.response?.data || err.message);
      setsavedRecipe([]);
    }
  };

 
  const profile = async () => {
    if (!token) return;
    try {
      const api = await axios.get(`${url}/user`, {
        headers: buildHeaders(true),
        withCredentials: true,
      });
      setuser(api.data.user || null);
      setuserId(api.data.user?._id || "");
    } catch (err) {
      console.error("profile error:", err?.response?.data || err.message);
      if (err?.response?.status === 401) {
       
        setToken("");
      }
    }
  };

 
  const recipeByUser = async (id) => {
    if (!id) {
      setuserRecipe([]);
      return;
    }
    try {
      const api = await axios.get(`${url}/user/${id}`, {
        headers: buildHeaders(false),
        withCredentials: true,
      });
      setuserRecipe(api.data.recipe || []);
    } catch (err) {
      console.error("recipeByUser error:", err?.response?.data || err.message);
      setuserRecipe([]);
    }
  };

  const logOut = () => {
    localStorage.removeItem("token");
    setToken("");
    setisAuthenticated(false);
    setuser(null);
    setuserId("");
    setsavedRecipe([]);
    setuserRecipe([]);
  };

  return (
    <AppContext.Provider
      value={{
        login,
        register,
        addRecipe,
        recipe,
        getRecipeById,
        savedRecipeById,
        getSavedRecipeById,
        savedRecipe,
        userRecipe,
        user,
        logOut,
        isAuthenticated,
        setisAuthenticated,
        setreload,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export default App_State;
