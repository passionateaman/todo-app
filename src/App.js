import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Personal');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Categories with colors
  const categories = {
    Personal: '#3498db',
    Work: '#e74c3c',
    Shopping: '#f39c12',
    Health: '#2ecc71',
    Study: '#9b59b6'
  };

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
    setDarkMode(savedDarkMode);
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString());
    document.body.style.backgroundColor = darkMode ? '#2c3e50' : '#f5f7fa';
  }, [darkMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        clearSearch();
        setEditingId(null);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Add new todo
  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        category: selectedCategory,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Start editing todo
  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  // Save edited todo
  const saveEdit = () => {
    if (editingText.trim() !== '') {
      setTodos(todos.map(todo =>
        todo.id === editingId ? { ...todo, text: editingText.trim() } : todo
      ));
    }
    setEditingId(null);
    setEditingText('');
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (editingId) {
        saveEdit();
      } else {
        addTodo();
      }
    }
  };

  // Handle edit key press
  const handleEditKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  // Filter todos based on search term and category
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || todo.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Clear search
  const clearSearch = () => {
    setSearchTerm('');
    setCategoryFilter('All');
  };

  // Calculate statistics
  const getStats = () => {
    const stats = {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length,
      categories: {}
    };
    
    Object.keys(categories).forEach(cat => {
      const categoryTodos = todos.filter(t => t.category === cat);
      stats.categories[cat] = {
        total: categoryTodos.length,
        completed: categoryTodos.filter(t => t.completed).length,
        pending: categoryTodos.filter(t => !t.completed).length
      };
    });
    
    return stats;
  };

  const stats = getStats();

  // Theme-aware styles
  const getAppStyles = () => ({
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: darkMode ? '#2c3e50' : '#f5f7fa',
    minHeight: '100vh',
    color: darkMode ? '#ecf0f1' : '#2c3e50',
    transition: 'all 0.3s ease'
  });

  const getHeaderStyles = () => ({
    textAlign: 'center',
    color: darkMode ? '#ecf0f1' : '#2c3e50',
    marginBottom: '30px',
    fontSize: 'clamp(2rem, 5vw, 2.5rem)',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
  });

  const getCardStyles = () => ({
    backgroundColor: darkMode ? '#34495e' : 'white',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: darkMode ? '0 4px 8px rgba(0,0,0,0.3)' : '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease'
  });

  const searchContainerStyles = {
    position: 'relative',
    marginBottom: '20px'
  };

  const getInputStyles = () => ({
    width: '100%',
    padding: '12px 40px 12px 16px',
    fontSize: '16px',
    border: `2px solid ${darkMode ? '#4a6741' : '#e1e8ed'}`,
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box',
    backgroundColor: darkMode ? '#2c3e50' : 'white',
    color: darkMode ? '#ecf0f1' : '#2c3e50'
  });

  const clearButtonStyles = {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    fontSize: '18px',
    color: darkMode ? '#bdc3c7' : '#95a5a6',
    cursor: 'pointer',
    padding: '5px',
    borderRadius: '50%',
    transition: 'color 0.3s ease'
  };

  const categoryFilterStyles = {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const getCategoryButtonStyles = (category, isActive) => ({
    padding: '8px 16px',
    fontSize: '14px',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    backgroundColor: isActive ? (categories[category] || '#34495e') : (darkMode ? '#4a6741' : '#ecf0f1'),
    color: isActive ? 'white' : (darkMode ? '#ecf0f1' : '#2c3e50'),
    transform: isActive ? 'scale(1.05)' : 'scale(1)'
  });

  const inputContainerStyles = {
    display: 'flex',
    marginBottom: '20px',
    gap: '10px',
    flexWrap: 'wrap'
  };

  const getFlexInputStyles = () => ({
    flex: '2',
    minWidth: '200px',
    padding: '12px 16px',
    fontSize: '16px',
    border: `2px solid ${darkMode ? '#4a6741' : '#e1e8ed'}`,
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    backgroundColor: darkMode ? '#2c3e50' : 'white',
    color: darkMode ? '#ecf0f1' : '#2c3e50'
  });

  const getSelectStyles = () => ({
    flex: '1',
    minWidth: '120px',
    padding: '12px 16px',
    fontSize: '16px',
    border: `2px solid ${darkMode ? '#4a6741' : '#e1e8ed'}`,
    borderRadius: '8px',
    outline: 'none',
    backgroundColor: darkMode ? '#2c3e50' : 'white',
    color: darkMode ? '#ecf0f1' : '#2c3e50',
    cursor: 'pointer',
    transition: 'border-color 0.3s ease'
  });

  const getButtonStyles = () => ({
    flex: '0 0 auto',
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: inputValue ? '#3498db' : (darkMode ? '#4a6741' : '#bdc3c7'),
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: inputValue ? 'pointer' : 'not-allowed',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease'
  });

  const actionButtonsStyles = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  };

  const todoListStyles = {
    listStyle: 'none',
    padding: '0',
    margin: '0'
  };

  const getTodoItemStyles = (completed) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    marginBottom: '10px',
    backgroundColor: darkMode ? '#34495e' : 'white',
    borderRadius: '8px',
    boxShadow: darkMode ? '0 2px 4px rgba(0,0,0,0.3)' : '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    transform: completed ? 'scale(0.98)' : 'scale(1)',
    opacity: completed ? '0.7' : '1',
    border: darkMode ? '1px solid #4a6741' : 'none'
  });

  const checkboxStyles = {
    marginRight: '12px',
    width: '18px',
    height: '18px',
    cursor: 'pointer'
  };

  const getTodoTextStyles = (completed) => ({
    flex: '1',
    fontSize: '16px',
    color: completed ? (darkMode ? '#95a5a6' : '#95a5a6') : (darkMode ? '#ecf0f1' : '#2c3e50'),
    textDecoration: completed ? 'line-through' : 'none',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    padding: '5px'
  });

  const getEditInputStyles = () => ({
    flex: '1',
    fontSize: '16px',
    padding: '5px',
    border: '2px solid #3498db',
    borderRadius: '4px',
    outline: 'none',
    backgroundColor: darkMode ? '#2c3e50' : 'white',
    color: darkMode ? '#ecf0f1' : '#2c3e50'
  });

  const categoryBadgeStyles = (category) => ({
    display: 'inline-block',
    padding: '4px 8px',
    fontSize: '12px',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: categories[category] || '#34495e',
    borderRadius: '12px',
    marginLeft: '10px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  });

  const deleteButtonStyles = {
    padding: '8px 12px',
    fontSize: '14px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease',
    marginLeft: '10px'
  };

  const getEmptyStateStyles = () => ({
    textAlign: 'center',
    color: darkMode ? '#bdc3c7' : '#7f8c8d',
    fontSize: '18px',
    fontStyle: 'italic',
    marginTop: '40px'
  });

  const getStatsStyles = () => ({
    textAlign: 'center',
    marginBottom: '20px',
    color: darkMode ? '#bdc3c7' : '#34495e',
    fontSize: '14px'
  });

  const themeToggleStyles = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '10px',
    backgroundColor: darkMode ? '#34495e' : '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '20px',
    transition: 'all 0.3s ease',
    zIndex: 1000
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const filteredCompletedCount = filteredTodos.filter(todo => todo.completed).length;
  const showingFiltered = searchTerm.trim() !== '' || categoryFilter !== 'All';
  const noSearchResults = showingFiltered && filteredTodos.length === 0;
  const hasCompleted = todos.some(todo => todo.completed);

  return (
    <div style={getAppStyles()}>
      {/* Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={themeToggleStyles}
        title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <h1 style={getHeaderStyles()}>My Todo App</h1>
      
      <div style={getCardStyles()}>
        {/* Search Input */}
        <div style={searchContainerStyles}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search todos... (Press Escape to clear)"
            style={{
              ...getInputStyles(),
              borderColor: searchTerm ? '#3498db' : (darkMode ? '#4a6741' : '#e1e8ed')
            }}
          />
          {searchTerm && (
            <button
              onClick={clearSearch}
              style={clearButtonStyles}
              onMouseOver={(e) => e.target.style.color = '#e74c3c'}
              onMouseOut={(e) => e.target.style.color = darkMode ? '#bdc3c7' : '#95a5a6'}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        
        {/* Task Stats */}
        {todos.length > 0 && (
          <div style={getStatsStyles()}>
            {showingFiltered ? (
              <>
                {filteredCompletedCount} of {filteredTodos.length} todos shown completed
                {(searchTerm || categoryFilter !== 'All') && (
                  <span style={{color: '#3498db', marginLeft: '10px'}}>
                    (filtered from {todos.length} total)
                  </span>
                )}
              </>
            ) : (
              `${completedCount} of ${todos.length} tasks completed`
            )}
            
            <button
              onClick={() => setShowStats(!showStats)}
              style={{
                marginLeft: '15px',
                padding: '4px 8px',
                fontSize: '12px',
                backgroundColor: 'transparent',
                color: darkMode ? '#bdc3c7' : '#34495e',
                border: `1px solid ${darkMode ? '#bdc3c7' : '#34495e'}`,
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {showStats ? 'Hide' : 'Show'} Details
            </button>
          </div>
        )}

        {/* Detailed Stats */}
        {showStats && todos.length > 0 && (
          <div style={{...getCardStyles(), fontSize: '14px', marginBottom: '20px'}}>
            <h3 style={{margin: '0 0 15px 0', textAlign: 'center'}}>📊 Statistics</h3>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px'}}>
              {Object.keys(categories).map(cat => (
                <div key={cat} style={{
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: darkMode ? '#2c3e50' : '#f8f9fa',
                  border: `2px solid ${categories[cat]}`
                }}>
                  <div style={{fontWeight: 'bold', color: categories[cat]}}>{cat}</div>
                  <div>Total: {stats.categories[cat].total}</div>
                  <div>Completed: {stats.categories[cat].completed}</div>
                  <div>Pending: {stats.categories[cat].pending}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Category Filter Buttons */}
      <div style={categoryFilterStyles}>
        <button
          onClick={() => setCategoryFilter('All')}
          style={getCategoryButtonStyles('All', categoryFilter === 'All')}
        >
          All ({todos.length})
        </button>
        {Object.keys(categories).map(category => (
          <button
            key={category}
            onClick={() => setCategoryFilter(category)}
            style={getCategoryButtonStyles(category, categoryFilter === category)}
          >
            {category} ({todos.filter(t => t.category === category).length})
          </button>
        ))}
      </div>

      <div style={getCardStyles()}>
        {/* Add Todo Input */}
        <div style={inputContainerStyles}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new todo... (Press Enter to add)"
            style={{
              ...getFlexInputStyles(),
              borderColor: inputValue ? '#3498db' : (darkMode ? '#4a6741' : '#e1e8ed')
            }}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={getSelectStyles()}
          >
            {Object.keys(categories).map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <button
            onClick={addTodo}
            style={getButtonStyles()}
            disabled={!inputValue.trim()}
          >
            Add Todo
          </button>
        </div>

        {/* Action Buttons */}
        {todos.length > 0 && (
          <div style={actionButtonsStyles}>
            {hasCompleted && (
              <button
                onClick={clearCompleted}
                style={{
                  padding: '8px 16px',
                  fontSize: '14px',
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Clear Completed ({completedCount})
              </button>
            )}
            <button
              onClick={clearSearch}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                backgroundColor: '#34495e',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Todo List */}
      {todos.length === 0 ? (
        <div style={getEmptyStateStyles()}>
          No todos yet. Add one above to get started! 📝
        </div>
      ) : noSearchResults ? (
        <div style={getEmptyStateStyles()}>
          No todos match your current filters 🔍
          <br />
          <div style={{marginTop: '15px'}}>
            <button
              onClick={clearSearch}
              style={{
                marginRight: '10px',
                padding: '8px 16px',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <ul style={todoListStyles}>
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              style={getTodoItemStyles(todo.completed)}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={checkboxStyles}
              />
              
              {editingId === todo.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyPress={handleEditKeyPress}
                  onBlur={saveEdit}
                  style={getEditInputStyles()}
                  autoFocus
                />
              ) : (
                <span
                  style={getTodoTextStyles(todo.completed)}
                  onDoubleClick={() => startEditing(todo.id, todo.text)}
                  title="Double-click to edit"
                >
                  {todo.text}
                </span>
              )}
              
              <span style={categoryBadgeStyles(todo.category)}>
                {todo.category}
              </span>
              
              <button
                onClick={() => deleteTodo(todo.id)}
                style={deleteButtonStyles}
                onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        marginTop: '40px',
        padding: '20px',
        color: darkMode ? '#7f8c8d' : '#95a5a6',
        fontSize: '12px'
      }}>
         Tips: Double-click to edit • Press Escape to clear • Enter to save
        <br />
        Data is automatically saved to your browser
      </div>
    </div>
  );
}

export default App;