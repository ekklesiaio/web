import { rolesOf } from "@ekklesiaio/ui/lib/auth/roles";

import { type ChurchPerson, type OpenInvitation } from "../_lib/church-users";

import { ChurchUsers } from "./church-users";

import {
  getBanStates,
  getChurchPeople,
  getOpenInvitations,
} from "@/lib/church-people";

// The table and the open invitations: the part of the Users page that waits for the people, so
// the page header can show first (the page puts this inside a Suspense boundary).
export async function UsersBody({ canInvite }: { canInvite: boolean }) {
  const [people, invitations, bans] = await Promise.all([
    getChurchPeople(),
    canInvite ? getOpenInvitations() : null,
    getBanStates(),
  ]);
  const rows: ChurchPerson[] = people.map((person) => ({
    memberId: person.id,
    userId: person.userId,
    name: person.user.name,
    email: person.user.email,
    roles: rolesOf(person.role),
    joinedAt: person.createdAt,
    banned: bans ? (bans.get(person.userId)?.banned ?? false) : null,
  }));
  const open: OpenInvitation[] | null = invitations
    ? invitations.map((invitation) => ({
        id: invitation.id,
        email: invitation.email,
        roles: rolesOf(invitation.role),
        sentAt: invitation.createdAt,
      }))
    : null;

  return <ChurchUsers invitations={open} people={rows} />;
}
