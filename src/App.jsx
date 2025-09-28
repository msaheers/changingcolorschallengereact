import Body from "./Components/Body";
import Header from "./Components/Header";

export default function App() {
  return (
    <div className="flex flex-col h-[100vh] bg-primary/70">
      <Header/>
      <Body/>
    </div>
  )
}