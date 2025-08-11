// 1. Define Contact interface
interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
}

// 2. Implement ContactManager class
class ContactManager {
  private contacts: Contact[] = [];

  // Add contact
  addContact(contact: Contact): void {
    // Check if contact with same id exists
    if (this.contacts.find(c => c.id === contact.id)) {
      console.log(`Error: Contact with id ${contact.id} already exists.`);
      return;
    }
    this.contacts.push(contact);
    console.log(`Contact added successfully: ${contact.name}`);
  }

  // View all contacts
  viewContacts(): Contact[] {
    return this.contacts;
  }

  // Modify contact by id, updatedContact can have partial properties
  modifyContact(id: number, updatedContact: Partial<Contact>): void {
    const contact = this.contacts.find(c => c.id === id);
    if (!contact) {
      console.log(`Error: Contact with id ${id} not found.`);
      return;
    }
    Object.assign(contact, updatedContact);
    console.log(`Contact with id ${id} updated successfully.`);
  }

  // Delete contact by id
  deleteContact(id: number): void {
    const index = this.contacts.findIndex(c => c.id === id);
    if (index === -1) {
      console.log(`Error: Contact with id ${id} not found.`);
      return;
    }
    this.contacts.splice(index, 1);
    console.log(`Contact with id ${id} deleted successfully.`);
  }
}

// 4. Testing the class
const manager = new ContactManager();

// Add contacts
manager.addContact({ id: 1, name: "Priya", email: "priya@example.com", phone: "1234567890" });
manager.addContact({ id: 2, name: "Ravi", email: "ravi@example.com", phone: "0987654321" });

// View contacts
console.log("All Contacts:", manager.viewContacts());

// Modify contact
manager.modifyContact(1, { phone: "1112223333" });

// View contacts after modification
console.log("Contacts after modification:", manager.viewContacts());

// Delete contact
manager.deleteContact(2);

// View contacts after deletion
console.log("Contacts after deletion:", manager.viewContacts());

// Try deleting non-existing contact to see error
manager.deleteContact(5);
