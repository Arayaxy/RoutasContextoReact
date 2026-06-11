import { Navigate, Route, Routes } from "react-router"
import {Home, Servicios, Registro, Login} from '../pages/index'

export const Rutas = () => {
    return (
        <>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/Servicios' element={<Servicios />} />
                <Route path='/Registro' element={<Registro />} />
                <Route path='/Login' element={<Login />} />

                <Route path='/*' element={<Navigate to={'/'} />} />
            </Routes>
        </>
    )
}
