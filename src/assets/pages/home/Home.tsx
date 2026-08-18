
export default function Home() {

  return (
    /*Container principal*/
    <div className="bg-indigo-900 flex justify-center">
        {/*Conainer com duas colunas*/}
        <div className="container grid grid-cols-2 text-white">
            {/*Conteúdo Texto*/}
            <div className="flex flex-col gap-4 items-center justify-center py-4">
                <h2 className="text-5xl font-bold animate-pulse">
                    Seja bem vindo!
                </h2>
                <p className="text-xl">
                    Expresse aqui suas ideias</p>
                <div className="rounded-lg border-2 border-solid border-white py-2 px-4">
                    <div className="flex justify-around gap-4 "
                >Nova postagem</div>
                </div>

            </div>

            {/*Imagem da página home*/}
            <div className="flex justify-center">
                <img 
                src="https://i.imgur.com/fyfri1v.png"
                alt="Imagem da página home"
                className="w-2/3"
                style={{
                    width: "66%"
                }}
                ></img>
            </div>

        </div>

    </div>
  )
}
