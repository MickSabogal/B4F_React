export default function UserGreeting(props) {
    if (!props.user) {
        return <h2>Welcome, Anonimo!</h2>;
    }
    else {
        return (
            <h2>Welcome back, {props.user.primeiro} {props.user.segundo}!</h2>
        );
    }
};