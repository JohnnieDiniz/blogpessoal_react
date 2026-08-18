import { Link } from "react-router-dom";

export default function NavBar() {
    return (

        /*Div da NavBar */
        <div className="bg-indigo-900 w-full py-4">

            {/* Div dos botões */}
            <div className=" container flex justify-between text-lg mx-8 font-bold text-white">
                <Link to='/' className="text-2xl font-bold">Blog Pessoal</Link>
                <div className="text-white gap-4 justify-center flex font-bold">
                Postagens -
                Temas -
                Cadastrar Tema -
                <Link to="/login" className="hover:underline">Sair</Link> 
                </div>

            </div>

        </div>
    );
}