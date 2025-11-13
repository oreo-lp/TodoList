type SignInProps = {
    email: string;
    setEmail(email: string): void;
    emailError: string;
    password: string;
    setPassword(email: string): void;
    passwordError: string;
    rememberMe: boolean;
    setRememberMe(rememberMe: boolean): void;
    handleSubmit(e: React.FormEvent<HTMLFormElement>): void;
}

export const SignIn = ({
    email, setEmail, emailError,
    password, setPassword, passwordError,
    rememberMe, setRememberMe, handleSubmit }: SignInProps) => {

    return (
        // 邮箱登录表单
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div>
                <div className="mt-1">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`appearance-none block w-full px-3 py-2 border ${emailError ? 'border-red-300' : 'border-gray-300'
                            } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                        placeholder="Email"
                    />
                    {emailError && (
                        <p className="mt-1 text-sm text-red-600">{emailError}</p>
                    )}
                </div>
            </div>

            <div>
                <div className="mt-1">
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`appearance-none block w-full px-3 py-2 border ${passwordError ? 'border-red-300' : 'border-gray-300'
                            } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                        placeholder="Password"
                    />
                    {passwordError && (
                        <p className="mt-1 text-sm text-red-600">{passwordError}</p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                        Remember Password
                    </label>
                </div>

                <div className="text-sm">
                    <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                        Forget Password
                    </a>
                </div>
            </div>

            <div>
                <button
                    type="submit"
                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg transform transition hover:-translate-y-0.5"
                >
                    sign in with email
                </button>
            </div>
        </form>

    )
}