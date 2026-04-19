import { createContext, useContext, useState, useEffect } from 'react';

const ClienteAuthContext = createContext();

export function ClienteAuthProvider({ children }) {
    const [cliente, setCliente] = useState(null);
    const [token, setToken]     = useState(localStorage.getItem('clienteToken'));

    useEffect(() => {
        const saved = localStorage.getItem('clienteUser');
        if (saved) setCliente(JSON.parse(saved));
    }, []);

    const loginCliente = (data) => {
        localStorage.setItem('clienteToken', data.token);
        localStorage.setItem('clienteUser', JSON.stringify({
            correo: data.correo,
            nombre: data.nombre,
            rol:    data.rol
        }));
        setToken(data.token);
        setCliente({ correo: data.correo, nombre: data.nombre, rol: data.rol });
    };

    const logoutCliente = () => {
        localStorage.removeItem('clienteToken');
        localStorage.removeItem('clienteUser');
        setToken(null);
        setCliente(null);
    };

    return (
        <ClienteAuthContext.Provider value={{ cliente, token, loginCliente, logoutCliente }}>
            {children}
        </ClienteAuthContext.Provider>
    );
}

export const useClienteAuth = () => useContext(ClienteAuthContext);