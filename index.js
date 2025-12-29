const webshare = document.getElementById("webshare")
const socks5 = document.getElementById("socks5")
const button = document.querySelector("button")

button.addEventListener("click", function () {
	const lines = webshare.value.split(/\r\n|\r|\n/)

    const socks5Lines = []

    for (const line of lines) {
        if (line == "") continue

        const [host, port, username, password] = line.split(":")
        if (host == "" || port == "" || username == "" || password == "") continue
        
        socks5Lines.push(`socks5h://${username}:${password}@${host}:${port}`)
    }

    socks5.value = JSON.stringify(socks5Lines)
})
