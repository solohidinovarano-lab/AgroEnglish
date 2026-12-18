import { z } from 'zod';
import { STORAGE_KEYS } from '@/src/constants';
import {
  ClassGroupSchema,
  UserProfileSchema,
  type ClassGroup,
  type UserProfile,
} from '@/src/types';
import { storageAdapter } from '../storage';
import type { StorageAdapter } from '../storage/StorageAdapter';

const ProfilesArraySchema = z.array(UserProfileSchema);
const GroupsArraySchema = z.array(ClassGroupSchema);

export class UserRepo {
  constructor(private readonly storage: StorageAdapter = storageAdapter) {}

  async listProfiles(): Promise<UserProfile[]> {
    return (await this.storage.get<UserProfile[]>(STORAGE_KEYS.profiles, ProfilesArraySchema)) ?? [];
  }

  async getProfile(id: string): Promise<UserProfile | null> {
    const all = await this.listProfiles();
    return all.find((p) => p.id === id) ?? null;
  }

  async saveProfile(profile: UserProfile): Promise<UserProfile> {
    const all = await this.listProfiles();
    const stamped: UserProfile = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };
    const idx = all.findIndex((p) => p.id === profile.id);
    if (idx >= 0) {
      all[idx] = stamped;
    } else {
      all.push(stamped);
    }
    await this.storage.set(STORAGE_KEYS.profiles, all);
    return stamped;
  }

  async saveAllProfiles(profiles: UserProfile[]): Promise<void> {
    await this.storage.set(STORAGE_KEYS.profiles, profiles);
  }

  async getSessionUserId(): Promise<string | null> {
    return this.storage.get<string>(STORAGE_KEYS.sessionUserId, z.string());
  }

  async setSessionUserId(userId: string | null): Promise<void> {
    if (!userId) {
      await this.storage.remove(STORAGE_KEYS.sessionUserId);
      return;
    }
    await this.storage.set(STORAGE_KEYS.sessionUserId, userId);
  }

  async listGroups(): Promise<ClassGroup[]> {
    return (await this.storage.get<ClassGroup[]>(STORAGE_KEYS.groups, GroupsArraySchema)) ?? [];
  }

  async saveGroup(group: ClassGroup): Promise<ClassGroup> {
    const groups = await this.listGroups();
    const idx = groups.findIndex((g) => g.id === group.id);
    if (idx >= 0) groups[idx] = group;
    else groups.push(group);
    await this.storage.set(STORAGE_KEYS.groups, groups);
    return group;
  }

  async saveAllGroups(groups: ClassGroup[]): Promise<void> {
    await this.storage.set(STORAGE_KEYS.groups, groups);
  }
}
