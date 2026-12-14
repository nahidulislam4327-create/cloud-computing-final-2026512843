
module.exports = async function (context, req) {
    try {
        const connectionInfo = context.bindings.connectionInfo;

        if (
            !connectionInfo ||
            !connectionInfo.url ||
            !connectionInfo.accessToken
        ) {
            context.log.error(
                "SignalR connection information is missing."
            );

            context.res = {
                status: 500,
                headers: {
                    "Content-Type": "application/json"
                },
                body: {
                    success: false,
                    message: "SignalR connection information could not be generated."
                }
            };
            return;
        }

        context.log("SignalR negotiation successful.");

        context.res = {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: connectionInfo
        };

    } catch (error) {
        context.log.error(
            "SignalR negotiation failed:",
            error
        );

        context.res = {
            status: 500,
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                success: false,
                message: error.message
            }
        };
    }
};
