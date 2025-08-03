import { Link, useParams } from 'react-router-dom';

const WelcomeComponent: FC = () => {
    const {username} = useParams<{ username: string }>();

    console.log(username);

    return (
        <div className="Welcome">
            <div className='container'>
                <h1>Welcome {username}</h1>
                <div>
                    {/* Link를 사용해 특정 컴포넌트만 새로고침. */}
                    Manage Your todos. <Link to="/todos">Click here </Link> to see your todos.
                </div>
            </div>
        </div>
    )
}
export default WelcomeComponent;