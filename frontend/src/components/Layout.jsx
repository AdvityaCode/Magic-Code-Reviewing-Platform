import React from "react";
import { Outlet } from "react-router";
import { useLocalAuth } from "../hooks/useLocalAuth";
import "../styles/layout.css";

export const Layout = () => {
  const { user, logout } = useLocalAuth();

  return (
    <div>
      <header className="app-header">
        <h1>Code Review</h1>
        <div>
          <span>Logged in as: {user?.name}</span>
          <div>
            <button style={{float: 'right'}}
              onClick={() => {
                logout();
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
};
