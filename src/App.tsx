import { BrowserRouter , Routes, Route, Navigate } from 'react-router-dom';
import Login from './authentication/Login';
import Register from './authentication/Register';
import './index.css';


function App() {

    return (
        <BrowserRouter>
            <div className="App">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
