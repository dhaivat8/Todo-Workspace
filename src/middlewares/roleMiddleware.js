const roleMiddleware = (requiredRoles) => {
    return (req, res, next) => {
        const userRoles = req.user.roles; // Assuming user roles are attached to the request object

        const hasAccess = requiredRoles.some(role => userRoles.includes(role));

        if (!hasAccess) {
            return res.status(403).json({ message: 'Access denied' });
        }

        next();
    };
};

module.exports = roleMiddleware;