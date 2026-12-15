
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const CustomerContext = createContext();

const API_URL = "http://localhost/belle-bloom-api/customer";

export function CustomerProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing customer session
  const checkLogin = async () => {
    try {
      const response = await fetch(`${API_URL}/check.php`, {
        method: "GET",
        credentials: "include"
      });

      const data = await response.json();

      if (data.success && data.authenticated) {
        setCustomer(data.customer);
      } else {
        setCustomer(null);
      }
    } catch (error) {
      console.error("Customer session error:", error);
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  // Register customer
  const register = async (customerData) => {
    try {
      const response = await fetch(`${API_URL}/register.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(customerData)
      });

      const data = await response.json();
      return data;

    } catch (error) {
      console.error("Registration error:", error);

      return {
        success: false,
        message: "Unable to connect to the server."
      };
    }
  };

  // Customer login
  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/login.php`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        setCustomer(data.customer);
      }

      return data;

    } catch (error) {
      console.error("Login error:", error);

      return {
        success: false,
        message: "Unable to connect to the server."
      };
    }
  };

  // Customer logout
  const logout = async () => {
    try {
      const response = await fetch(`${API_URL}/logout.php`, {
        method: "POST",
        credentials: "include"
      });

      const data = await response.json();

      if (data.success) {
        setCustomer(null);
      }

      return data;

    } catch (error) {
      console.error("Logout error:", error);

      return {
        success: false,
        message: "Unable to log out. Please try again."
      };
    }
  };

  return (
    <CustomerContext.Provider
      value={{
        customer,
        loading,
        register,
        login,
        logout,
        checkLogin
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  return useContext(CustomerContext);
}
