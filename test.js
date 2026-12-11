import { FormZen } from "./dist/index.js";

const form = new FormZen(
    "#myForm",
    {
        email: {
            label: "Email",
            ariaLabel: "Work email address",
            type: "email",
            required: true
        },

        password: {
            label: "Password",
            type: "password",
            required: true
        },

        bio: {
            label: "Bio",
            type: "textarea"
        },

        hobbies: {
            label: "Hobbies",
            type: "select",
            options: [
                "Sport",
                "Music"
            ],
            multiple: true
        }
    },
    (data) => {
        console.log(data);
    },
    {
        label: "Sign in",
        ariaLabel: "Sign in to your account"
    },
    {
        label: "Sign-in form"
    }
);