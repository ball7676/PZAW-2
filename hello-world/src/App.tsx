import "./App.css";
import { useState } from "react";

let canWork = false;

export default function App() {
    const [CharacterForm, setCharacterForm] = useState({
        name: "",
        race: "",
        class: "",
        level: 1,
        description: "",
        isPublic: false,
    });

    const [errors, setErrors] = useState<
        Partial<Record<keyof typeof CharacterForm, string>>
    >({});

    function handleSubmit(e: React.ChangeEvent<any>){
        e.preventDefault();

        const ValidationErrors = validateForm()
        setErrors(ValidationErrors);

        if (Object.keys(ValidationErrors).length > 0){
            if (ValidationErrors.name){
                console.log(ValidationErrors.name);
            }
            if (ValidationErrors.race){
                console.log(ValidationErrors.race);
            }
            if (ValidationErrors.class){
                console.log(ValidationErrors.class);
            }
            if (ValidationErrors.level){
                console.log(ValidationErrors.level)
            }
            if (ValidationErrors.description){
                console.log(ValidationErrors.description);
            }
            console.log(ValidationErrors);
            return;
        }

        canWork = true;

        console.log(CharacterForm);
    }

    function handleChange(e: React.ChangeEvent<any>){
        e.preventDefault();

        const ValidationErrors = validateForm()
        setErrors(ValidationErrors);

    }

    function validateForm() {
        const errors: Partial<Record<keyof typeof CharacterForm, string>> = {};
        if (!CharacterForm.name) {
            errors.name = "Imię jest wymagane";
        }
        if (CharacterForm.name.length < 3){
            errors.name = "Imię musi mieć minimum 3 znaki";
        }
        if (CharacterForm.name.length > 20){
            errors.name = "Imię musi mieć maksymalnie 20 znaków";
        }
        if (!CharacterForm.race) {
            errors.race = "Rasa jest wymagana";
        }
        if (!CharacterForm.class) {
            errors.class = "Klasa jest wymagana";
        }
        if (CharacterForm.level < 1) {
            errors.level = "Poziom musi być liczbą dodatnią";
        }
        if (CharacterForm.level > 100) {
            errors.level = "Poziom nie może być większy niż 100";
        }
        if (CharacterForm.level % 1 !== 0) {
            errors.level = "Poziom musi być liczbą całkowitą";
        }
        if (CharacterForm.description.length > 200) {
            errors.description = "Opis nie może mieć więcej niż 200 znaków";
        }

        if (Object.keys(errors).length > 0) {
            canWork = false;
        }
        return errors;
    }

    return (
        <>
        <form onSubmit={handleSubmit} onBlur={handleChange}>
            <div>
                <label htmlFor="name">Imię:</label>
                <input
                    style={errors.name ? { backgroundColor: "red" } : undefined}
                    type="text"
                    id="name"
                    value={CharacterForm.name}
                    onChange={(e) => setCharacterForm({...CharacterForm, name: e.target.value})}
                />
                <br/><br/>

                <label htmlFor="race:">Rasa:</label>
                <select
                    style={errors.race ? { backgroundColor: "red" } : undefined}
                    id="race"
                    value={CharacterForm.race}
                    onChange={(e) => setCharacterForm({...CharacterForm, race: e.target.value})}
                    >
                        <option value="" disabled>Wybierz rasę</option>
                        <option value="Człowiek">Człowiek</option>
                        <option value="Elf">Elf</option>
                        <option value="Krasnolud">Krasnolud</option>
                        <option value="Ork">Ork</option>
                </select>
                <br/><br/>

                <label htmlFor="class:">Klasa:</label>
                <select
                    style={errors.class ? { backgroundColor: "red" } : undefined}
                    id="class"
                    value={CharacterForm.class}
                    onChange={(e) => setCharacterForm({...CharacterForm, class: e.target.value})}
                    >
                        <option value="" disabled>Wybierz klasę</option>
                        <option value="Wojownik">Wojownik</option>
                        <option value="Mag">Mag</option>
                        <option value="Łucznik">Łucznik</option>
                </select>
                <br/><br/>

                <label htmlFor="level:">Poziom:</label>
                <input
                    style={errors.level ? { backgroundColor: "red" } : undefined}
                    type="number"
                    id="level"
                    value={CharacterForm.level}
                    onChange={(e) => setCharacterForm({...CharacterForm, level: Number(e.target.value)})}
                    />
                <br/><br/>

                <label htmlFor="description:">Opis:</label>
                <textarea
                    style={errors.description ? { backgroundColor: "red" } : undefined}
                    id="description"
                    value={CharacterForm.description}
                    onChange={(e) => setCharacterForm({...CharacterForm, description: e.target.value})}
                    />
                <br/>
                <p>{CharacterForm.description.length}/200</p>
                <br/>

                <label htmlFor="isPublic:">Postać publiczna:</label>
                <input
                    type="checkbox"
                    id="isPublic"
                    checked={CharacterForm.isPublic}
                    onChange={(e) => setCharacterForm({...CharacterForm, isPublic: e.target.checked})}
                    />
                <br/><br/>

                <button
                    type="submit"
                    >
                    Stwórz postać
                </button>

                <button type="reset" onClick={() => {
                    setCharacterForm({
                        name: "",
                        race: "",
                        class: "",
                        level: 1,
                        description: "",
                        isPublic: false,
                    });
                    setErrors({});
                    canWork = false;
                }}> Wyczyść pola </button>

                {errors.name && <p className="error">{errors.name}</p>}
                {errors.race && <p className="error">{errors.race}</p>}
                {errors.class && <p className="error">{errors.class}</p>}
                {errors.level && <p className="error">{errors.level}</p>}
                {errors.description && <p className="error">{errors.description}</p>}

                { canWork && 
                    <div>
                        <br/>
                        {!(CharacterForm.name.length === 0) && !errors.name && !errors.race && !errors.class && !errors.level && !errors.description && <p className="character">Imię: {CharacterForm.name}, Rasa: {CharacterForm.race}, Klasa: {CharacterForm.class}, Poziom: {CharacterForm.level}, Opis: {CharacterForm.description}, Postać publiczna: {CharacterForm.isPublic ? "Publiczna" : "Nie Publiczna"}, </p>}
                    </div>
                }
            </div>
        </form>
        </>
    )
    
}