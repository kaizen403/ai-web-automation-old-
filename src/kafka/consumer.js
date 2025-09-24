import { Kafka } from "kafkajs";
import { login } from "../automation/puppeteer.js";

const kafka = new Kafka({ brokers: ["localhost:9092"] });
const consumer = kafka.consumer({ groupId: "automation-group" });

export const runConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({
    topic: "automation-requests",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const task = JSON.parse(message.value.toString());
      console.log(`Processing task:`, task);

      if (task.action === "login") {
        await login(task.details);
      }
    },
  });
};

// Run the consumer immediately
runConsumer().catch(console.error);
