import React, { useState } from 'react';
import { registerUser } from '../../services/apiService';

interface RegisterProps {
  onRegisterSuccess: () => void;
  onNavigateToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onNavigateToLogin }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("As senhas não coincidem.");
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            await registerUser({ username, email, password });
            alert("Cadastro realizado com sucesso! Por favor, faça o login.");
            onRegisterSuccess();
        } catch (err: any) {
            setError(err.message || "Falha no cadastro.");
        } finally {
            setIsLoading(false);
        }
    };

  return (
    <div className="bg-[#D93F6E] p-6 sm:p-8 rounded-2xl shadow-2xl animate-fade-in w-full max-w-sm">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-white">CADASTRO</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input type="email" placeholder="Email..." value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#381127] text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#F2B705]" required />
        <input type="text" placeholder="Nome de usuário..." value={username} onChange={e => setUsername(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#381127] text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#F2B705]" required />
        <input type="password" placeholder="Senha..." value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#381127] text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#F2B705]" required />
        <input type="password" placeholder="Confirmar senha..." value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#381127] text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#F2B705]" required />
        
        {error && <p className="text-sm text-yellow-300 text-center">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#F2B705] text-[#381127] font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors !mt-8 disabled:opacity-50 disabled:cursor-wait"
        >
          {isLoading ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
      <p className="text-center text-sm text-white mt-6">
        Já tem uma conta?{' '}
        <button onClick={onNavigateToLogin} className="font-bold text-[#2EC4D9] hover:underline disabled:text-gray-400" disabled={isLoading}>
          Login
        </button>
      </p>
    </div>
  );
};

export default Register;