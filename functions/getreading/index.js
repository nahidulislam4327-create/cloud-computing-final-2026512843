
module.exports = async function (context, req) {
    try {
        const readings = context.bindings.readings || [];

        context.res = {
            status: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                success: true,
                count: readings.length,
                data: readings
            }
        };

    } catch (error) {
        context.log.error("Cosmos DB Error:", error);

        context.res = {
            status: 500,
            body: {
                success: false,
                message: error.message
            }
        };
    }
};
