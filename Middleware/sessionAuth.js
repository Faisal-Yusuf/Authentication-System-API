function isAuthenticated(req, res, next) {
    if(req.session && req.sesison.user) {
        req.user = req.session.user
        return next()
    }
    return res.status(404).json({ message: 'Unauthorized!' })
}

function requiredRole(role) {
    return (req, res, next) => {
        if(!req.user) return res.status(401).json({ message: "Unauthorized" })
        
        if(req.user.role === role) return next()
        return res.status(403).json({ message: "Forbidden" })
    }
}