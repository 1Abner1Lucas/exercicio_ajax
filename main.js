async function buscarPerfilGithub() {

    try {

        const resposta = await fetch("https://api.github.com/users/1Abner1Lucas")

        if (!resposta.ok) {
            throw new Error("Erro na requisição")
        }

        const dados = await resposta.json()

        document.getElementById("avatar").src = dados.avatar_url
        document.getElementById("nome").innerText = dados.name || "Sem nome"
        document.getElementById("usuario").innerText = "@" + dados.login

        document.getElementById("repos").innerText = dados.public_repos
        document.getElementById("seguidores").innerText = dados.followers
        document.getElementById("seguindo").innerText = dados.following

        document.getElementById("linkGithub").href = dados.html_url

    } catch (erro) {

        console.log("Erro ao buscar dados:", erro)

    }

}

buscarPerfilGithub()