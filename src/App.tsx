import './App.css'
import {useForm, type SubmitHandler} from "react-hook-form";

type FormFields = {
    email: string,
    password: string,
}

function App() {

    const {register, handleSubmit, watch, formState: {errors}} = useForm<FormFields>()

    const onSubmit: SubmitHandler<FormFields> = (data) => console.log(data)

    console.log(watch("email"))

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input {...register("email", {required: true})} type={'text'} placeholder={'Email'}/>
                {errors.email && <span>This field is required</span>}
                <input {...register("password", {required: true})} type={'password'} placeholder={'Password'}/>
                {errors.password && <span>This field is required</span>}
                <button type={'submit'}>Submit</button>
            </form>
        </>
    )
}

export default App
