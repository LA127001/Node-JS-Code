let forms = (req, res) => {
     res.write(`  <form action="/submit" method = "post">
          <input type="text" placeholder="Enter name" name = 'name'>
          <input type="text" placeholder="Enter email" name = 'email'>
          <button>Submit</button>
     </form>`)
}

module.exports = forms;