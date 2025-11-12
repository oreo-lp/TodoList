import { useState } from "react";
import { supabase } from "./supabaseClient";

export const Authentication = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleEmailChanged = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value)
    }
    const handlePasswordChanged = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value)
    }

    const handleSignUp = () => {
        const signUp = async () => {
            const { error: signUpError } = await supabase.auth.signUp({ email, password });
            if (signUpError) {
                console.log("注册有误,具体信息为:", signUpError.message)
            } else {
                console.log("注册成功！")
            }
        }
        signUp();   // 一定要进入到邮箱中，点击邮箱的认证按钮，这样才算注册成功
    }

    const handleSignIn = () => {
        const signIn = async () => {
            const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
            if (signInError) {
                console.log("登录有误,具体信息为:", signInError.message)
                console.log("email = " + email + "; password = " + password)
            } else {
                console.log("登录成功！")
            }
        }
        signIn();
    }


    return (
        <div>
            <div className="signUp">
                <div>
                    邮箱: <input type='text' placeholder="请输入邮箱" onChange={handleEmailChanged} />
                </div>
                <div>
                    密码: <input type='password' placeholder="请输入密码" onChange={handlePasswordChanged} />
                </div>
                <button onClick={handleSignUp}>注册</button>
            </div>

            <div className="signIn">
                <div>
                    邮箱: <input type='text' placeholder="请输入邮箱" onChange={handleEmailChanged} />
                </div>
                <div>
                    密码: <input type='password' placeholder="请输入密码" onChange={handlePasswordChanged} />
                </div>
                <button onClick={handleSignIn}>登录</button>
            </div>
        </div>
    )
};