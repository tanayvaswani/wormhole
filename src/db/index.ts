import { db } from "./drizzle";
import {
  user,
  session,
  account,
  verification,
  prompt,
  promptRegistry,
} from "./schema";
import { v4 as uuidv4 } from "uuid";

export async function seed() {
  try {
    console.log("Starting database seeding...");

    const testUsers = [
      {
        id: uuidv4(),
        name: "Test User 1",
        email: "test1@example.com",
        emailVerified: true,
        image: "https://via.placeholder.com/150",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        name: "Test User 2",
        email: "test2@example.com",
        emailVerified: true,
        image: "https://via.placeholder.com/150",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        name: "Admin User",
        email: "admin@example.com",
        emailVerified: true,
        image: "https://via.placeholder.com/150",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    console.log("Inserting users...");
    const insertedUsers = await db.insert(user).values(testUsers).returning();
    console.log(`Inserted ${insertedUsers.length} users`);

    const testAccounts = [
      {
        id: uuidv4(),
        accountId: "password",
        providerId: "credentials",
        userId: testUsers[0].id,
        password: await hashPassword("password123"),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        accountId: "google-oauth",
        providerId: "google",
        userId: testUsers[1].id,
        accessToken: "mock-access-token",
        refreshToken: "mock-refresh-token",
        idToken: "mock-id-token",
        accessTokenExpiresAt: new Date(Date.now() + 3600000),
        refreshTokenExpiresAt: new Date(Date.now() + 86400000 * 30),
        scope: "email profile",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        accountId: "password",
        providerId: "credentials",
        userId: testUsers[2].id,
        password: await hashPassword("admin123"),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    console.log("Inserting accounts...");
    const insertedAccounts = await db
      .insert(account)
      .values(testAccounts)
      .returning();
    console.log(`Inserted ${insertedAccounts.length} accounts`);

    const testSessions = [
      {
        id: uuidv4(),
        expiresAt: new Date(Date.now() + 86400000 * 7),
        token: `session-token-${uuidv4()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
        ipAddress: "127.0.0.1",
        userAgent: "Mozilla/5.0 Test Browser",
        userId: testUsers[0].id,
      },
      {
        id: uuidv4(),
        expiresAt: new Date(Date.now() + 86400000 * 7),
        token: `session-token-${uuidv4()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
        ipAddress: "192.168.1.1",
        userAgent: "Safari/14.0 Test Browser",
        userId: testUsers[1].id,
      },
    ];

    console.log("Inserting sessions...");
    const insertedSessions = await db
      .insert(session)
      .values(testSessions)
      .returning();
    console.log(`Inserted ${insertedSessions.length} sessions`);

    const testVerifications = [
      {
        id: uuidv4(),
        identifier: "verify-email",
        value: "pending-verification@example.com",
        expiresAt: new Date(Date.now() + 3600000),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        identifier: "password-reset",
        value: testUsers[0].email,
        expiresAt: new Date(Date.now() + 1800000),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    console.log("Inserting verifications...");
    const insertedVerifications = await db
      .insert(verification)
      .values(testVerifications)
      .returning();
    console.log(`Inserted ${insertedVerifications.length} verifications`);

    const testPromptRegistries = [
      {
        id: uuidv4(),
        name: "Customer Support Templates",
        description: "Collection of prompts for handling customer inquiries",
        userId: testUsers[0].id,
        isPublic: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        name: "Content Creation",
        description: "Prompts for generating marketing content",
        userId: testUsers[1].id,
        isPublic: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        name: "System Prompts",
        description: "Core system prompts for various functionalities",
        userId: testUsers[2].id,
        isPublic: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    console.log("Inserting prompt registries...");
    const insertedRegistries = await db
      .insert(promptRegistry)
      .values(testPromptRegistries)
      .returning();
    console.log(`Inserted ${insertedRegistries.length} prompt registries`);

    const testPrompts = [
      {
        id: uuidv4(),
        content:
          "Hello {{userName}}, how can I help you with your {{issueType}} today?",
        type: "customer_service",
        variables: [
          { name: "userName", description: "Customer name" },
          { name: "issueType", description: "Type of issue" },
        ],
        model: "gpt-4",
        modelSettings: { temperature: 0.7, max_tokens: 500 },
        live: true,
        version: 1,
        spanId: uuidv4(),
        registryId: testPromptRegistries[0].id,
        userId: testUsers[0].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        content:
          "Create a {{contentType}} about {{topic}} for our {{audience}} that highlights {{keyFeature}}.",
        type: "marketing",
        variables: [
          {
            name: "contentType",
            description: "Type of content (blog, email, etc)",
          },
          { name: "topic", description: "Main topic" },
          { name: "audience", description: "Target audience" },
          { name: "keyFeature", description: "Key feature to highlight" },
        ],
        model: "gpt-3.5-turbo",
        modelSettings: { temperature: 0.9, max_tokens: 1000 },
        live: true,
        version: 2,
        spanId: uuidv4(),
        registryId: testPromptRegistries[1].id,
        userId: testUsers[1].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        content:
          "System: You are an AI assistant focused on {{domain}} expertise. {{rules}}",
        type: "system",
        variables: [
          { name: "domain", description: "Domain of expertise" },
          { name: "rules", description: "System rules and constraints" },
        ],
        model: "gpt-4-turbo",
        modelSettings: { temperature: 0.2, max_tokens: 8000 },
        live: false,
        version: 1,
        spanId: uuidv4(),
        registryId: testPromptRegistries[2].id,
        userId: testUsers[2].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    console.log("Inserting prompts...");
    const insertedPrompts = await db
      .insert(prompt)
      .values(testPrompts)
      .returning();
    console.log(`Inserted ${insertedPrompts.length} prompts`);

    console.log("Database seeding completed successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

async function hashPassword(password: string): Promise<string> {
  return `hashed_${password}`;
}

if (require.main === module) {
  seed()
    .then(() => {
      console.log("Seeding completed successfully");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seeding failed:", error);
      process.exit(1);
    });
}
