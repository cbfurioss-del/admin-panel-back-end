import { users, createId, currentTime } from "./store";
import { User, UserStatus } from "./types";

export function listUsers() {
  return users;
}

export function getUser(id: string) {
  return users.find((user) => user.id === id) ?? null;
}

export function createUser(data: Partial<User>) {
  const newUser: User = {
    id: createId(),
    name: data.name ?? "Unnamed User",
    email: data.email ?? "unknown@example.com",
    password: data.password ?? "",
    status: data.status ?? "ACTIVE",
    roleId: data.roleId ?? "STAFF",
    createdAt: currentTime(),
    updatedAt: currentTime(),
  };

  users.push(newUser);
  return newUser;
}

export function updateUser(id: string, data: Partial<User>) {
  const user = users.find((item) => item.id === id);
  if (!user) {
    return null;
  }

  user.name = data.name ?? user.name;
  user.email = data.email ?? user.email;
  user.password = data.password ?? user.password;
  user.status = (data.status as UserStatus) ?? user.status;
  user.roleId = data.roleId ?? user.roleId;
  user.updatedAt = currentTime();

  return user;
}

export function deleteUser(id: string) {
  const index = users.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  users.splice(index, 1);
  return true;
}
