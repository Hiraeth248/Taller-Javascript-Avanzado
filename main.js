const inputName = document.getElementById("inputName");
const btnSend = document.getElementById("btnForm");
const title = document.getElementById("title");

function getAthletes() 
{
    return new Promise((resolve, reject) => {
        console.log("Obteniendo información...");
        setTimeout(() => {
            let a = 2;
            if(a>1)
            {
                resolve([
                { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
                { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
                { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
                { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
                { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
            ]);
            }
            else
            {
                reject("Error al obtener información.")
            }
        }, 1200);
    });
}

async function loadDashBoard() {
    const container = document.getElementById("athletes-container");
    container.textContent = "Cargando atletas...";
    try
    {
        const athletes = await getAthletes();
        container.innerHTML = "";

        const formattedAthletes = athletes.map(athlete => {
            return{
             ...athlete,
             user: athlete.user.toUpperCase(),
             level: athlete.points > 50 ? "Elite" : "Amateur"
            };
        });
        formattedAthletes.forEach(athlete => {
            const row = document.createElement("div");
            const text = document.createElement("span");
            text.textContent = 
             `Nombre:  ${athlete.user} | Puntos: ${athlete.points} | Nivel: ${athlete.level} | Estado: ${athlete.status}`;
            const button = document.createElement("button");

            button.textContent = "Comprar";
            button.onclick = () => {
                athlete.status = "active";
                text.textContent =
                    `Nombre: ${athlete.user} | Puntos: ${athlete.points} | Nivel: ${athlete.level} | Estado: active `;
                row.style.backgroundColor = "lightgreen";
            };

            row.appendChild(text);
            row.appendChild(button);
            container.appendChild(row);
        });
    }
    catch(error)
    {
        console.error(error);
    }
    finally
    {
        console.log("Información Obtenida Correctamente")
    }
}
loadDashBoard();