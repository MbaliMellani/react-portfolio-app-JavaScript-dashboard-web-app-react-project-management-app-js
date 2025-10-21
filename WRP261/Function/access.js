// Function to determine access level based on user role
const getAccessLevel = (name, role) => {
    let accessMessage;

    switch (role) {
        case 'Admin':
            accessMessage = `${name} has all access.`;
            break;
        case 'Lecturer':
            accessMessage = `${name} has access to create and delete tests.`;
            break;
        case 'Student':
            accessMessage = `${name} has access to read tests.`;
            break;
        case 'Other':
            accessMessage = `${name} is a trial user.`;
            break;
        default:
            accessMessage = `${name} has no recognized role.`;
            break;
    }

    return accessMessage;
};

// Example usage
const userName = 'Ryan';
const userRole = 'Lecturer';

// Get and log the access level for the user
const accessLevel = getAccessLevel(userName, userRole);
console.log(accessLevel);
