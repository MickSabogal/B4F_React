import CheckList from "./components/CheckList"

function App() {
  return (
    <div className="h-dvh w-full flex fle-col items-center justify-center">
      <ul>
        <CheckList
          items={[
            {text:"Tarefa um", done:true},
            {text:"Tarefa dois", done: false},
          ]}
        />
      </ul>
    </div>
  );
}

export default App;
