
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
        },
        {
            type: "function",
            function: {
                name: "get_chatrooms",
                description: "Get the list of available BadgerChat chatrooms",
                parameters: {
                    type: "object",
                    properties: {},
                    required: []
                }
            },
            handler: async () => {
                const response = await fetch(
                    "https://cs571api.cs.wisc.edu/rest/s26/hw11/chat/chatrooms",
                    {
                        method: "GET",
                        headers: {
                            "X-CS571-ID": "bid_10e35309d2ac64bc7069610e3dfa27a6cdd106f16d7f89f38573dac8615f5091"
                        }
                    }
                );

                const data = await response.json();
                return JSON.stringify(data);
            }
        },
        {
            type: "function",
            function: {
                name: "get_messages",
                description: "Get up to 10 recent BadgerChat posts. If chatroom is provided, return posts from that chatroom; otherwise return recent posts across all chatrooms.",
                parameters: {
                    type: "object",
                    properties: {
                        chatroom: {
                            anyOf: [
                                { type: "string" },
                                { type: "null" }
                            ],
                            description: "Optional case-sensitive chatroom name"
                        },
                        n: {
                            anyOf: [
                                { type: "integer" },
                                { type: "null" }
                            ],
                            description: "Optional number of posts to return (1–10)"
                        }
                    },
                    required: []
                }
            },
            handler: async ({ chatroom, n } = {}) => {

                const safeN = Math.min(Math.max(n || 10, 1), 10);

                let url = "https://cs571api.cs.wisc.edu/rest/s26/hw11/chat/messages";
                const params = new URLSearchParams();

                if (chatroom) {
                    params.append("chatroom", chatroom);
                }

                if (params.toString()) {
                    url += `?${params.toString()}`;
                }

                const response = await fetch(url, {
                    method: "GET",
                    headers: {
                        "X-CS571-ID": "bid_10e35309d2ac64bc7069610e3dfa27a6cdd106f16d7f89f38573dac8615f5091"
                    }
                });

                const data = await response.json();

                if (Array.isArray(data.messages)) {
                    data.messages = data.messages.slice(0, safeN);
                }

                return JSON.stringify(data);
            }
        },
        {
            type: "function",
            function: {
                name: "create_post",
                description: "Create a new post in a specific chatroom after user confirmation",
                parameters: {
                    type: "object",
                    properties: {
                        chatroom: {
                            type: "string",
                            description: "Case-sensitive chatroom name. Must be one of the available chatrooms."
                        },
                        title: {
                            type: "string",
                            description: "Title of the post"
                        },
                        content: {
                            type: "string",
                            description: "Body content of the post"
                        }
                    },
                    required: ["chatroom", "title", "content"]
                }
            },
            handler: async (args = {}, { confirmPost }) => {
                const { chatroom, title, content } = args;

                if (!chatroom || !title || !content) {
                    return JSON.stringify({
                        msg: "Missing required fields. Ask the user for the chatroom, title, and content."
                    });
                }

                const confirmed = await confirmPost({
                    chatroom,
                    title,
                    content
                });

                if (!confirmed) {
                    return JSON.stringify({
                        msg: "The user cancelled the post. Do not retry."
                    });
                }

                const params = new URLSearchParams();
                params.append("chatroom", chatroom);

                const response = await fetch(
                    `https://cs571api.cs.wisc.edu/rest/s26/hw11/chat/messages?${params.toString()}`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "X-CS571-ID": "bid_10e35309d2ac64bc7069610e3dfa27a6cdd106f16d7f89f38573dac8615f5091"
                        },
                        credentials: "include",
                        body: JSON.stringify({
                            title,
                            content
                        })
                    }
                );

                const data = await response.json();
                return JSON.stringify(data);
            }
        }
    ]

}
