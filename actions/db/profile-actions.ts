"use server"

import { createProfile, getProfileByUserId } from "@/db/queries/profile-queris";
import { InsertProfile } from "@/db/schema";
import { ActionState } from "@/types/action-types";
import { revalidatePath } from "next/cache";

export async function createProfileAction(data: InsertProfile): Promise<ActionState<InsertProfile>> {
    try {
        const newProfile = await createProfile(data);
        revalidatePath("/profile");
        return {
            isSuccess: true,
            message: "Profile created successfully",
            data: newProfile,
        };
    } catch (error) {
        console.error(error);
        return {
            isSuccess: false,
            message: "Failed to create profile",
            data: undefined,
        };
    }
}

export async function getProfileAction(userId: string): Promise<ActionState<InsertProfile>> {
    try {
        const profile = await getProfileByUserId(userId);
        return {
            isSuccess: true,
            message: "Profile fetched successfully",
            data: profile,
        };
    } catch (error) {
        console.error(error);
        return {
            isSuccess: false,
            message: "Failed to get profile",
            data: undefined,
        };
    }
}