const User = {
    _email: 'v@vk.com',
    _password: "abcd",

    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email = value
    },
    get password(){
        return this. password.toUpperCase()
    },

    set password(value){
        this._password = value
    }
}

const tea = Object.create(User)
console.log(tea.email);