import { base } from "../__core/app";

/** Sweet one-liners served to the note generator. */
const NOTES = [
  "Vibhu, tumhari hansi meri favourite sound hai — koi gaana uske paas nahi aata.",
  "Din kaisa bhi ho, tumse baat karke theek ho jata hai.",
  "Tum wo insaan ho jiske saath silence bhi comfortable lagta hai.",
  "Bhagwan ne jab Vibhu ko banaya, thoda extra time liya hoga.",
  "Meri saari achhi yaadon mein tum kahin na kahin ho.",
  "Tumhare bina din adhura lagta hai — literally.",
  "Tum jab khush hoti ho, mera pura mood set ho jata hai.",
  "You are not an option, Vibhu. You are the priority.",
  "Har roz tumhe pehle se zyada pasand karta hoon. Kaise? Pata nahi.",
  "Tumhari aankhein baat karti hain — aur main sunta rehta hoon.",
  "Agar main kabhi kuch sahi karta hoon, uska aadha credit tumhara hai.",
  "Tum meri comfort zone ho, aur mera favourite adventure bhi.",
  "Duniya ki bheed mein tum meri sabse shaant jagah ho.",
  "Vibhu naam sunte hi chehre pe smile aa jaati hai. Try karke dekho.",
  "Thank you for being exactly the way you are. Kuch badalne ki zarurat nahi.",
  "Tum wo wajah ho jiski liye boring din bhi yaad rehte hain.",
  "Tumhara 'khaana kha liya?' duniya ke sabse sweet sawaal mein aata hai.",
  "Main tumhe miss karta hoon, chahe hum kal hi mile ho.",
  "Tumhari care itni quiet hai ki log notice nahi karte — main karta hoon.",
  "Vibhu, tum meri best decision ho — bina soche liya, phir bhi perfect.",
];

export const notes = {
  list: base.handler(() => ({ notes: NOTES })),
  random: base.handler(() => ({
    note: NOTES[Math.floor(Math.random() * NOTES.length)] as string,
  })),
};
