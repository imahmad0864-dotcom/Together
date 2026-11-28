const userService = require('./user.service')

const getMe = async (req, res) => {
    const user = await userService.requireById(req.user.id, true)
    return res.status(200).json(user)
}

module.exports = { getMe }
