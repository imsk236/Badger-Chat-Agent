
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
        },
        {
            type: "function",
            function: {
                name: "whoami",
                description: "Check if the user is logged in and get their username",
                parameters: {
                    type: "object",
                    properties: {},
                    required: []
                }
            },
            handler: async () => {
                const response = await fetch(
                    "https://cs571api.cs.wisc.edu/rest/s26/hw11/chat/whoami",
                    {
                        method: "GET",
                        headers: {
                            "X-CS571-ID": "bid_10e35309d2ac64bc7069610e3dfa27a6cdd106f16d7f89f38573dac8615f5091"
                        },
                        credentials: "include"
                    }
                );

                const data = await response.json();
                return JSON.stringify(data);
            }
        }
    ];
}
