import chatMemberships from '../data/chatMemberships.json';
import eventsData from '../data/events.json';

export interface ChatMembership {
  userId: string;
  eventId: string;
  joinedAt: string;
}

export function addUserToEventChat(userId: string, eventId: string): void {
  // Check if user is already in the chat
  if (isUserInEventChat(userId, eventId)) {
    return; // User is already in the chat, don't add again
  }

  // In a real app, this would be an API call to add the user to the chat
  const membership: ChatMembership = {
    userId,
    eventId,
    joinedAt: new Date().toISOString(),
  };
  
  // Add to local storage for demo purposes
  chatMemberships.memberships.push(membership);
}

export function getUserEventChats(userId: string) {
  // Get all events the user is a member of
  const userMemberships = chatMemberships.memberships.filter(
    (membership) => membership.userId === userId
  );

  // Map memberships to event data
  return userMemberships.map((membership) => {
    const event = eventsData.find((e) => e.id === membership.eventId);
    if (!event) return null;

    return {
      id: membership.eventId,
      eventId: event.id,
      eventImage: event.image,
      eventName: event.title,
      lastMessage: "Welcome to the event chat!", // This would come from a real chat system
      timestamp: new Date(membership.joinedAt).toLocaleString(),
    };
  }).filter(Boolean); // Remove any null entries
}

export function isUserInEventChat(userId: string, eventId: string): boolean {
  return chatMemberships.memberships.some(
    (membership) => membership.userId === userId && membership.eventId === eventId
  );
} 