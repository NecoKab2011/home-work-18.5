import React, { useState, useEffect } from "react";
import { nanoid } from "nanoid";

// 🟡 Компоненти першої секції
import { Section } from "./components/Section/Section.jsx";
import { FeedbackOptions } from "./components/FeedbackOptions/FeedbackOptions.jsx";
import { Statistics } from "./components/Statistics/Statistics.jsx";

// 🔵 Компоненти другої секції
import ContactForm from "./components/ContactForm/ContactForm.jsx";
import ContactList from "./components/ContactList/ContactList.jsx";
import Filter from "./components/Filter/Filter.jsx";

// 🎨 Стилі
import { GlobalStyles } from "./GlobalStyles.js";
import { Box, Title1, Title2 } from "./App.js";

const App = () => {
  /* -------------------- 🟡 Секція 1: Feedback -------------------- */
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [total, setTotal] = useState(0);
  const [positivePercentage, setPositivePercentage] = useState("0%");

  const countTotalFeedback = (event) => {
    const key = event.target.textContent.toLowerCase();
    if (key === "good") setGood((prev) => prev + 1);
    if (key === "neutral") setNeutral((prev) => prev + 1);
    if (key === "bad") setBad((prev) => prev + 1);
  };

  useEffect(() => {
    const totalFeedback = good + neutral + bad;
    setTotal(totalFeedback);

    const positive = totalFeedback > 0 ? `${Math.round((good * 100) / totalFeedback)}%` : "0%";
    setPositivePercentage(positive);
  }, [good, neutral, bad]);

  /* -------------------- 🔵 Секція 2: Phonebook -------------------- */
  const [contacts, setContacts] = useState([
    { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
    { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
    { id: "id-3", name: "Eden Clements", number: "645-17-79" },
    { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
  ]);

  const [filter, setFilter] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("contacts");
    if (saved) setContacts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (name, number) => {
    const isExist = contacts.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase()
    );

    if (isExist) {
      alert(`${name} is already in contacts`);
      return;
    }

    const newContact = { id: nanoid(), name, number };
    setContacts((prev) => [...prev, newContact]);
  };

  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  const changeFilter = (e) => {
    setFilter(e.target.value);
  };

  const getFilteredContacts = () => {
    const normalizedFilter = filter.toLowerCase();
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalizedFilter)
    );
  };

  const visibleContacts = getFilteredContacts();

  /* -------------------- ✅ RETURN -------------------- */
  return (
    <>
      <GlobalStyles />

      {/* 🟡 Секція Feedback */}
      <Section title="Please leave feedback">
        <FeedbackOptions
          options={["Good", "Neutral", "Bad"]}
          onLeaveFeedback={countTotalFeedback}
        />
      </Section>

      <Section title="Statistics">
        <Statistics
          good={good}
          neutral={neutral}
          bad={bad}
          total={total}
          positivePercentage={positivePercentage}
        />
      </Section>

      {/* 🔵 Секція Phonebook */}
      <Box>
        <Title1>Phonebook</Title1>
        <ContactForm onAddContact={addContact} />

        <Title2>Contacts</Title2>
        <Filter value={filter} onChange={changeFilter} />
        <ContactList contacts={visibleContacts} onDeleteContact={deleteContact} />
      </Box>
    </>
  );
};

export default App;
