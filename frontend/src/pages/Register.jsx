import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import logo from "../assets/logo.svg"
import {
    Eye, EyeOff, Mail, Lock, User, UserCheck,
    ShoppingBag
} from 'lucide-react';
import { useNavigate } from 'react-router-dom'; 
import { registerUserApi } from '../services/authApis';

const RegistrationPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate(); // optional navigation

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
        reset
    } = useForm();

    const watchPassword = watch('password');

    const passwordStrength = (password) => {
        if (!password) return { score: 0, label: '', color: '' };

        let score = 0;
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' };
        if (score <= 3) return { score, label: 'Fair', color: 'bg-yellow-500' };
        if (score <= 4) return { score, label: 'Good', color: 'bg-blue-500' };
        return { score, label: 'Strong', color: 'bg-green-500' };
    };

    const strength = passwordStrength(watchPassword);

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            const { confirmPassword, terms, ...registrationData } = data;

            const res=await registerUserApi(data);
            console.log(res);

            if (res.status===200) {
                alert('Registration successful!');
                reset();
                navigate('/login'); // optional
            }
        } catch (error) {
            alert('Error during registration');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
            <div className="max-w-lg w-full space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="flex justify-center mb-6">
                        {/* logo */}
                       <div>
                        <img src={logo} alt="" />
                       </div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Create Account</h1>
                    <p className="text-gray-600 text-lg">
                        Join us and start your shopping journey today
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="bg-white shadow-2xl rounded-2xl p-8 space-y-6">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                {...register('fullName', {
                                    required: 'Full name is required',
                                    minLength: { value: 2, message: 'At least 2 characters' },
                                    pattern: { value: /^[a-zA-Z\s]+$/, message: 'Only letters and spaces' }
                                })}
                                placeholder="Enter your full name"
                                className={`block w-full pl-12 pr-4 py-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                                    }`}
                            />
                        </div>
                        {errors.fullName && <p className="text-sm text-red-600 mt-1">{errors.fullName.message}</p>}
                    </div>

                    {/* Username */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Username</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <UserCheck className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                {...register('username', {
                                    required: 'Username is required',
                                    minLength: { value: 3, message: 'Minimum 3 characters' },
                                    maxLength: { value: 20, message: 'Max 20 characters' },
                                    pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, underscores' }
                                })}
                                placeholder="Choose a username"
                                className={`block w-full pl-12 pr-4 py-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 ${errors.username ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                                    }`}
                            />
                        </div>
                        {errors.username && <p className="text-sm text-red-600 mt-1">{errors.username.message}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                {...register('email', {
                                    required: 'Email is required',
                                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                                })}
                                placeholder="Enter your email"
                                className={`block w-full pl-12 pr-4 py-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                                    }`}
                            />
                        </div>
                        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Account Type</label>
                        <select
                            {...register('role', { required: 'Please select a role' })}
                            className={`block w-full px-4 py-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 ${errors.role ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                                }`}
                        >
                            <option value="">Select account type</option>
                            <option value="customer">Customer</option>
                            <option value="seller">Seller</option>
                            <option value="admin">Admin</option>
                        </select>
                        {errors.role && <p className="text-sm text-red-600 mt-1">{errors.role.message}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                {...register('password', {
                                    required: 'Password is required',
                                    minLength: { value: 6, message: 'Minimum 6 characters' }
                                })}
                                placeholder="Create a strong password"
                                className={`block w-full pl-12 pr-12 py-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-gray-900 placeholder-gray-500 ${errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center"
                            >
                                {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                            </button>
                        </div>
                        {watchPassword && (
                            <div className="mt-2">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Password Strength:</span>
                                    <span className={`${strength.color.replace('bg-', 'text-')} font-medium`}>{strength.label}</span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
                                    <div className={`h-2 ${strength.color} rounded-full`} style={{ width: `${(strength.score / 5) * 100}%` }}></div>
                                </div>
                            </div>
                        )}
                        {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">Confirm Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                {...register('confirmPassword', {
                                    required: 'Please confirm your password',
                                    validate: value => value === watchPassword || 'Passwords do not match'
                                })}
                                placeholder="Confirm password"
                                className={`block w-full pl-12 pr-12 py-4 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-gray-900 placeholder-gray-500 ${errors.confirmPassword ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center"
                            >
                                {showConfirmPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                            </button>
                        </div>
                        {errors.confirmPassword && <p className="text-sm text-red-600 mt-1">{errors.confirmPassword.message}</p>}
                    </div>

                    {/* Terms */}
                    <div>
                        <label className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
                            <input
                                type="checkbox"
                                {...register('terms', { required: 'You must accept terms to continue' })}
                                className="mt-1 h-5 w-5 text-purple-600 border-gray-300 rounded"
                            />
                            <span>
                                I agree to the{' '}
                                <a href="#" className="text-purple-600 underline">Terms and Conditions</a>{' '}
                                and{' '}
                                <a href="#" className="text-purple-600 underline">Privacy Policy</a>
                            </span>
                        </label>r
                        {errors.terms && <p className="text-sm text-red-600 mt-1">{erros.terms.message}</p>}
                    </div>

                    {/* Submit */}
                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-4 px-6 rounded-xl transition duration-200 font-semibold text-white ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-b from-[#127FFF] to-[#0067FF] hover:from-blue-700 hover:to-purple-700'
                                }`}
                        >
                            {isLoading ? 'Registering...' : 'Create Account'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegistrationPage;
