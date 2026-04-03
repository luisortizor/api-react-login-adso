import { useState } from 'react';
import './App.css';

function App() {
  const [isLogin, setIsLogin] = useState(true); // Controla si se muestra Login o Registro
  const [nomuser, setNomuser] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(''); // Limpiar mensajes anteriores
    
    // Si isLogin es true, vamos a /login. Si es false, vamos a / (registro)
    const url = isLogin ? 'http://localhost:3000/login' : 'http://localhost:3000/';
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nomuser, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setError(false);
        setMensaje(data.message); // "Autenticación satisfactoria" o "Usuario registrado"
        if (!isLogin) setIsLogin(true); // Si se registró, lo pasamos al login
      } else {
        setError(true);
        setMensaje(data.message || "Ocurrió un error"); // "Error en la autenticación"
      }
    } catch (err) {
      setError(true);
      setMensaje("Error al conectar con el servidor. ¿Está encendido?");
    }
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Usuario:</label>
            <input 
              type="text" 
              value={nomuser} 
              onChange={(e) => setNomuser(e.target.value)} 
              required 
            />
          </div>
          
          <div className="input-group">
            <label>Contraseña:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" className="btn-submit">
            {isLogin ? 'Ingresar' : 'Crear cuenta'}
          </button>
        </form>

        {/* Muestra el mensaje de éxito o error */}
        {mensaje && (
          <div className={`mensaje ${error ? 'error' : 'exito'}`}>
            {mensaje}
          </div>
        )}

        <p className="toggle-text">
          {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <span className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;