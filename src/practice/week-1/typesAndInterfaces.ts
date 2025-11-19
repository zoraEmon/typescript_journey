type Person = {
    name: string;
    sex: string;
    age: number;
};

type Profession = {
    work: string;
};

type Professional = Person & Profession;

const teacher: Professional = {
    name: "Semwanda",
    sex: "Male",
    age: 40,
    work: "Teacher"
}

export const greeting = (): void => {
    console.log(`Hello, I am ${teacher.name}! I am ${teacher.age} years old. I am a ${teacher.work}.`);
};

interface Animal {
    class: string;
    family: string;
    species: string;
}

interface Canine extends Animal {
    breed: string;
}

const dog: Canine = {
    class: "Mammalia",
    family: "Canine",
    species: "Dog",
    breed: "Chiuaua"
};

export const dogGreeting = (): void => {
    console.log(`Arf arf arf! - ${dog.class}, ${dog.family}, ${dog.species}, ${dog.breed}`);
}



