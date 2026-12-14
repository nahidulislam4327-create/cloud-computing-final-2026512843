
module.exports = async function (context, eventHubMessages) {
    try {
        const messages = Array.isArray(eventHubMessages)
            ? eventHubMessages
            : [eventHubMessages];

        const documents = [];

        for (const message of messages) {
            let data;

            try {
                data = typeof message === "string"
                    ? JSON.parse(message)
                    : message;
            } catch (error) {
                context.log.error("Invalid JSON message:", message);
                continue;
            }

            const reading = {
                id: data.id || `${data.deviceId || "device"}-${Date.now()}-${documents.length}`,
                deviceId: data.deviceId || "unknown",
                scenario: data.scenario ?? null,
                course: data.course ?? null,
                temperature: Number(data.temperature),
                humidity: Number(data.humidity),
                absHumidity: data.absHumidity ?? null,
                status: data.status ?? "Unknown",
                highHumidity: data.highHumidity ?? false,
                emailSubject: data.emailSubject ?? null,
                receivedAt: data.receivedAt || new Date().toISOString()
            };

            documents.push(reading);
        }

        if (documents.length === 0) {
            context.log("No valid telemetry messages received.");
            return;
        }

        // Save telemetry data to Cosmos DB
        context.bindings.outputDocuments = documents;

        // Send live telemetry to Azure SignalR
        context.bindings.signalRMessages = documents.map(reading => ({
            target: "newReading",
            arguments: [reading]
        }));

        context.log(
            `${documents.length} telemetry readings processed successfully.`
        );

    } catch (error) {
        context.log.error("IoT Telemetry Processing Error:", error);
        throw error;
    }
};
