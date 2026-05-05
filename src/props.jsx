//Props are used to pass data from one component to another (parent → child).
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return <Greeting name="Simon" />;
}