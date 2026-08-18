import { GithubLogoIcon, LinkedinLogoIcon, WhatsappLogoIcon } from "@phosphor-icons/react";

export default function Footer(){

    let data = new Date().getFullYear()

    return(

        <div className="bg-indigo-900">

            <div className="text-white font-bold justify-center flex py-1">
              <h3> Desenvolvido por João Vitor Diniz Alves | Copyright: {data}</h3>
            </div>

            <div className="text-white flex justify-center py-1">
                <p>Redes Sociais</p>
            </div>
            <div className="flex justify-center gap-4 ">
                <LinkedinLogoIcon size={36} weight="light" color="white" />
                <GithubLogoIcon size={36} weight="light" color="white"/>
                <WhatsappLogoIcon size={36} weight="light" color="white"/>
            </div>
        </div>

    );

}