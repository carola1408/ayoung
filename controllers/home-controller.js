const homeController = {
  getHome: (req, res) => {
    return res.render('home')
  }
}

module.exports = homeController;