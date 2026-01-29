export const login = () => {
     return(`    <form action="/submit" method="post">
          <input type="text" placeholder="Name">
          <br>
          <br>
          <input type="password" placeholder="password">
          <br>
          <br>
          <button>Submit</button>
<br>
          <a href ='/' > Go to home</a>
     </form>`)
}