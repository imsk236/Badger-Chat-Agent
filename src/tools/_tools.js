
export async function getToolDefs() {

    return [
        {
            type: "function",
            function: {
                name: "login",
                description:
                    "Use when the user wants to log in or sign in. Direct them to the Login button and do not collect credentials in chat.",
                parameters: {
                    type: "object",
                    properties: {},
                    required: []
                }
            },
            handler: async () => {
                return "Sure! Please use the Login button/tab at the top of the app to sign in. Don’t share your username or password in chat—enter it only in the login form.";
            }
        },
        {
            type: "function",
            function: {
                name: "register",
                description:
                    "Use when the user wants to register or create an account. Direct them to the Register button and do not collect credentials in chat.",
                parameters: {
                    type: "object",
                    properties: {},
                    required: []
                }
            },
            handler: async () => {
                return "Sure! Please use the Register button/tab at the top of the app to create an account. Don’t share your personal details or password in chat—enter them only in the registration form.";
            }
        },
        {
            type: "function",
            function: {
                name: "logout",
                description:
                    "Use when the user wants to log out or sign out. Direct them to the Logout button.",
                parameters: {
                    type: "object",
                    properties: {},
                    required: []
                }
            },
            handler: async () => {
                return "Sure! Please use the Logout button/tab at the top of the app to sign out.";
            }
        }
    ];
}
