import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/store/authStore';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().default(false),
});

const HARDCODED_CREDS = {
  email: 'intern@demo.com',
  password: 'intern123'
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const {
      register,
      handleSubmit,
      formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
        email: '',
        password: '',
        rememberMe: false
    }
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError('');
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (data.email === HARDCODED_CREDS.email && data.password === HARDCODED_CREDS.password) {
      login(data.email);
      // Navigate to where they were trying to go, or home
      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    } else {
      setError('Invalid email or password');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-sm text-gray-500 mt-2">Sign in to manage your tasks</p>
        </div>

        {error && (
            <div className="mb-4 p-3 text-sm text-red-700 bg-red-100 rounded-lg border border-red-200">
                {error}
            </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              {...register('email')}
              type="email"
              className={cn(
                  "w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all",
                  errors.email ? "border-red-500" : "border-gray-300"
              )}
              placeholder="intern@demo.com"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              {...register('password')}
              type="password"
               className={cn(
                  "w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all",
                  errors.password ? "border-red-500" : "border-gray-300"
              )}
              placeholder="intern123"
            />
             {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          <div className="flex items-center">
             <input 
                id="remember-me"
                type="checkbox"
                {...register('rememberMe')}
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
             />
             <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">Remember me</label>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign in'}
          </button>
        </form>
        
        <div className="mt-6 text-center text-xs text-gray-400">
            <p>Demo Credentials:</p>
            <p>Email: intern@demo.com</p>
            <p>Password: intern123</p>
        </div>
      </div>
    </div>
  );
}
