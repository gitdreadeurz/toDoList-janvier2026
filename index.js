// Ligne a mettre dans chaque fichier JS au début 
// Cette ligne permet de vérifier que mes éléments DOM sont bien chargés
document.addEventListener("DOMContentLoaded", function(){
    // Recuperation d'un élément DOM(HTML) par son Id
    // Mette toutes les constantes en début de fonction pour mieux se répérer
        const addTask = document.getElementById("add-task");
        const libelleTask = document.getElementById("libelle-task");
        const tasks = document.getElementById("tasks");


    // Met le curseur de l'utilisateur automatiquement dans l'input à son arrivée sur la page
        libelleTask.focus();

    // Ecoute l'evenement d'envoi sur ma variable addTask qui contient mon formulaire
        addTask.addEventListener('submit', function(e){
            // Bloque le rafraichissement de la page
            e.preventDefault();

            // libelleTask.value => input.value pour récupérer la valeur d'un input HTML
            console.log(libelleTask.value);

            // document.createElement(balise) qui crée l'élement HTML en JS
            // Ici je crée <li></li>
            let li = document.createElement("li");
            // Je crée une div pour acceuillir la checkbox et la corbeille
            let div = document.createElement("div");

            // Création du checkbox puis je précise son type
            let checkbox = document.createElement("input");
            checkbox.type = "checkbox" ;

            // Ecouter un changement de valeur sur ma checkbox
            checkbox.addEventListener("change", function(){
                // Permet de vérifier si la checkbox est cochée ou non
                if (checkbox.checked == true) {
                    // Ici on ajoute la class finished à mon li
                    li.classList.add("finished");
                } else {
                    // Ici on supprime la class finished de mon li
                    li.classList.remove("finished");
                }
            })

            // <i class="fa-solid fa-trash-can" style="color: #63f52e;"></i>
            let deleteIcon = document.createElement("i");
            deleteIcon.classList.add("fa-solid")
            deleteIcon.classList.add("fa-trash")
            deleteIcon.style.color = "#63f52e";

            // On ecoute l'evenement click sur mon element deleteIcon
            deleteIcon.addEventListener("click", function () {
                // Supprime le li de mon HTML avec la fonction remove()
                li.remove();
            })

            // Le innerText vient mettre du texte entre les chevrons <li> ICI </li>
            li.innerText = libelleTask.value;

            // Ajouter la checkbox à ma div
            div.appendChild(checkbox);

            // Ajouter l'icone trash à ma div
            div.appendChild(deleteIcon);

            li.appendChild(div);

            // Ici, mon li est crée mais n'est pas ajouté à mon HTML
            // Donc je vais ajouter ce li à mon ul grace à la fonction appendChild()
            // appendChild => Je lui ajoute l'enfant dans les parenthèses
            tasks.appendChild(li);

            // Remet l'input a une vlaeur vide
            libelleTask.value = "";
        })
})