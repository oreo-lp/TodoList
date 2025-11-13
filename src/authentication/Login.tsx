import { useState } from 'react';
import { supabase } from "./supabaseClient";
import { SignIn } from './SignIn';
import { SignUp } from './SignUp';


const Login = () => {
    // 登录方式切换状态
    const [loginType, setLoginType] = useState('signin'); // 'signin' 或 'signup'

    // 邮箱登录相关状态
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');


    // 邮箱验证函数
    const validateEmail = (email: string) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    };


    // 处理表单提交
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        let isValid = true;

        if (loginType === 'signin') {
            // 重置错误信息
            setEmailError('');
            setPasswordError('');

            // 验证邮箱
            if (!email) {
                setEmailError('请输入邮箱地址');
                isValid = false;
            } else if (!validateEmail(email)) {
                setEmailError('请输入有效的邮箱地址');
                isValid = false;
            }

            // 验证密码
            if (!password) {
                setPasswordError('请输入密码');
                isValid = false;
            } else if (password.length < 6) {
                setPasswordError('密码长度至少为6个字符');
                isValid = false;
            }

            if (isValid) {
                // 调用supabase进行验证
                const signIn = async () => {
                    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
                    if (signInError) {
                        window.alert("登录有误,具体信息为:" + signInError.message)
                    } else {
                        window.alert('成功登录')
                    }
                }
                signIn();
            }
        } else {
            // 验证邮箱
            if (!email) {
                setEmailError('请输入邮箱地址');
                isValid = false;
            } else if (!validateEmail(email)) {
                setEmailError('请输入有效的邮箱地址');
                isValid = false;
            }

            // 验证密码
            if (!password) {
                setPasswordError('请输入密码');
                isValid = false;
            } else if (password.length < 6) {
                setPasswordError('密码长度至少为6个字符');
                isValid = false;
            }
            if (isValid) {
                const signUp = async () => {
                    const { error: signUpError } = await supabase.auth.signUp({ email, password });
                    if (signUpError) {
                        // console.log("注册有误,具体信息为:", signUpError.message)
                        window.alert("Invalid login credentials")
                        // Email not confirmed!
                    } else {
                        window.alert('A verification link has been sent to your email.' +
                            'You can either click the link in your email orenter the verification code.');
                    }
                }
                signUp();
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-blue-500 via-purple-500 to-pink-500">
            <div className="w-full max-w-md p-8 space-y-8 bg-white bg-opacity-95 backdrop-blur-sm rounded-xl shadow-2xl">
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-gray-900">登录</h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Welcome to Scripod
                    </p>
                </div>

                {/* 登录方式切换 */}
                <div className="flex rounded-md shadow-sm p-1 bg-gray-100">
                    <button
                        type="button"
                        onClick={() => setLoginType('signin')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${loginType === 'signin'
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        SignIn
                    </button>

                    <button
                        type="button"
                        onClick={() => setLoginType('signup')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${loginType === 'signup'
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        SignUp
                    </button>
                </div>

                {loginType === 'signin' ? (
                    <>
                        <SignIn
                            email={email}
                            setEmail={setEmail}
                            emailError={emailError}
                            password={password}
                            setPassword={setPassword}
                            passwordError={passwordError}
                            rememberMe={rememberMe}
                            setRememberMe={setRememberMe}
                            handleSubmit={handleSubmit}
                        />
                    </>) : (
                    <>
                        <SignUp
                            email={email}
                            setEmail={setEmail}
                            emailError={emailError}
                            password={password}
                            setPassword={setPassword}
                            passwordError={passwordError}
                            handleSubmit={handleSubmit}
                        />
                    </>
                )}

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">
                                或者使用
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <div>
                            <a
                                href="#"
                                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition transform hover:-translate-y-0.5"
                            >
                                <span className="sr-only">使用微信登录</span>
                                微信
                            </a>
                        </div>
                        <div>
                            <a
                                href="#"
                                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition transform hover:-translate-y-0.5"
                            >
                                <span className="sr-only">使用QQ登录</span>
                                QQ
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Login;