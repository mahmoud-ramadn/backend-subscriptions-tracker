import dayjs from "dayjs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { serve } = require("@upstash/workflow/express");
import Subscription from "../models/subscriptions.mode.js";

const REMINDERS = [7, 5, 2];

export const sendReminders = serve(async (context) => {
  const { subscriptionId } = context.requestPayload; // ✅ اسم مصحح
  const subscription = await fetchSubscription(context, subscriptionId);

  if (!subscription || subscription.status !== "active") return;

  const renewalDate = dayjs(subscription.renewalDate); // ✅ الاسم الصحيح من الـ model

  // ✅ تأكد إن الاشتراك لسه ساري
  if (renewalDate.isBefore(dayjs())) {
    console.log(
      `Renewal date has passed for subscription ${subscription._id}. Stopping workflow.`
    );
    return;
  }

  for (const days of REMINDERS) {
    const reminderDate = renewalDate.subtract(days, "day");

    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(
        context,
        `Reminder ${days} days before`,
        reminderDate
      );
      await triggerReminder(
        context,
        `Reminder ${days} days before`,
        reminderDate
      );
    }
  }
});

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run("get subscription", async () => {
    return Subscription.findById(subscriptionId).populate("user", "name email");
  });
};

const sleepUntilReminder = async (context, label, date) => {
  console.log(`Sleeping until ${label} at ${date}`);
  await context.sleepUntil(label, date.toDate()); // ✅ استخدم date.toDate()
};

const triggerReminder = async (context, label, date) => {
  await context.run(label, () => {
    console.log(`Triggering ${label} at ${date}`);

    
  });
};
