import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    getUser();
  }, [])

  async function getUser() {
    let data = await fetch('http://localhost:3300/')
    data = await data.json()
    console.log(data)
  }
  return <>
    <h1>API call here</h1>

  </>
}
export default App;