// src/domain/persona/Person.js

export class Person {
  constructor({ id, firstName, lastName, email, birthDate }) {
    this.id = id;                     // string or UUID
    this.firstName = firstName;        // string
    this.lastName = lastName;          // string
    this.email = email;                // string
    this.birthDate = birthDate;        // Date
  }
}