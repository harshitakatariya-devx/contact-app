export function isAdmin(user: any) {
  return user?.role === "admin";
}

export function isMember(user: any) {
  return user?.role === "member";
}
