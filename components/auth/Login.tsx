import React, { useState } from 'react';
import { loginUser } from '../../services/apiService';

interface LoginProps {
  onLoginSuccess: (token: string) => void;
  onNavigateToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onNavigateToRegister }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            const data = await loginUser({ username, password });
            onLoginSuccess(data.access);
        } catch (err: any) {
            setError(err.message || "Falha no login.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-[#D93F6E] p-6 sm:p-8 rounded-2xl shadow-2xl animate-fade-in w-full max-w-sm">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-white">LOGIN</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
                <input type="text" placeholder="Nome de usuário..." value={username} onChange={e => setUsername(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#381127] text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#F2B705]" required />
                <div className="relative">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Senha..." 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        className="w-full px-4 py-3 rounded-lg bg-[#381127] text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#F2B705]" 
                        required 
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-400 hover:text-white">
                        {showPassword ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064-7 9.542-7 .847 0 1.67.126 2.463.362m4.343 1.943A9.969 9.969 0 0121.542 12c-1.274 4.057-5.064 7-9.542 7a10.05 10.05 0 01-1.375-.082M9 12a3 3 0 116 0 3 3 0 01-6 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" /></svg>
                        )}
                    </button>
                </div>
                
                {error && <p className="text-sm text-yellow-300 text-center">{error}</p>}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#F2B705] text-[#381127] font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors !mt-8 disabled:opacity-50 disabled:cursor-wait"
                >
                    {isLoading ? 'Entrando...' : 'Entrar'}
                </button>
            </form>
            <p className="text-center text-sm text-white mt-6">
                Não tem uma conta?{' '}
                <button onClick={onNavigateToRegister} className="font-bold text-[#2EC4D9] hover:underline disabled:text-gray-400" disabled={isLoading}>
                    Cadastre-se
                </button>
            </p>
        </div>
    );
};

export default Login;