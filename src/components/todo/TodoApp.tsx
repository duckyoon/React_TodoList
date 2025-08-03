import { FC } from 'react';

const TodoApp: FC = () => {
    return (
        <div className="TodoApp">
            <h1>Todo Management Application</h1>
            <LoginComponent />
            {/* <WelcomeComponent /> */}
        </div>
    );
};

export default TodoApp;

const LoginComponent: FC = () => {
    return (
        <div className="Login">
            <h2>Login Component</h2>
            <div className='LoginForm'>
                <div>
                    <label htmlFor="">User Name</label>
                    <input type="text" name="username" id="username" />
                </div>
                <div>
                    <label htmlFor="">Password</label>
                    <input type="Password" name="Password" id="username" />
                </div>
                <div>
                    <button type="button" name='login'>login</button>
                </div>
            </div>
        </div>
    )
}

const WelcomeComponent: FC = () => {
    return (
        <div className="Welcome">
            <h2>Welcome Component</h2>
        </div>
    )
}