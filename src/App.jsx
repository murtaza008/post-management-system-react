import React from "react";
import Posts from "./components/Posts";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Post Management System
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A modern CRUD application built with React, Axios, and Tailwind CSS
          </p>
        </header>

        <main>
          <Posts />
        </main>

        <footer className="mt-16 text-center text-gray-500">
          <p>&copy; 2025 Post Management System. Built with React & Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
