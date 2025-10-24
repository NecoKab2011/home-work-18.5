import { useContext } from "react";
import { List } from "./ContactList.js";
import ContactItem from "../ContactItem/ContactItem.jsx";
import { ContactsContext } from "../../context/ContactsContext.jsx";

const ContactList = () => {
  const { visibleContacts, deleteContact } = useContext(ContactsContext);

  return (
    <List>
      {visibleContacts.map(({ id, name, number }) => (
        <ContactItem
          key={id}
          id={id}
          name={name}
          number={number}
          onDelete={deleteContact}
        />
      ))}
    </List>
  );
};

export default ContactList;