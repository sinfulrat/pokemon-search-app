console.log("test")
  const searchInput = document.getElementById("search-input");
  const searchButton = document.getElementById("search-button");
  const pokemonName = document.getElementById("pokemon-name");
  const pokemonId = document.getElementById("pokemon-id");
  const pokemonWeight = document.getElementById("weight");
  const pokemonHeight = document.getElementById("height");
  const pokemonTypes = document.getElementById("types");
  const pokemonHp = document.getElementById("hp");
  const pokemonAttack = document.getElementById("attack");
  const pokemonDefense = document.getElementById("defense");
  const pokemonSpecialAttack = document.getElementById("special-attack");
  const pokemonSpecialDefense = document.getElementById("special-defense");
  const pokemonSpeed = document.getElementById("speed");
  const spriteContainer = document.getElementById("sprite-container");
  
  const getPokemon = async () => {
    try {
      const nameOrId = searchInput.value.toLowerCase() //takes the user input nad lowercases it
      console.log(nameOrId)
      const res = await fetch(`https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/${nameOrId}`); //fetch data from the api using the user input
      const data = await res.json(); //parses data to json
      setPokemonInfo(data) 
    } catch (err) {
      alert ("Pokémon not found")
      console.log(err);
    }
  };
  
  const setPokemonInfo = data => { // destructure to take specific properties
    const {name, id, weight, height, types, sprites, stats} = data

    //populating the html with data
    pokemonName.textContent = `${name.toUpperCase()}`
    pokemonId.textContent = `#${id}`
    pokemonWeight.textContent = `Weight: ${weight}`
    pokemonHeight.textContent = `Height: ${height}`
    spriteContainer.innerHTML = `<img id = "sprite "src = "${sprites.front_default}" alt = "${name}">`
    pokemonHp.textContent = `${stats[0].base_stat}`
    pokemonAttack.textContent = `${stats[1].base_stat}`
    pokemonDefense.textContent = `${stats[2].base_stat}`
    pokemonSpecialAttack.textContent = `${stats[3].base_stat}`
    pokemonSpecialDefense.textContent = `${stats[4].base_stat}`
    pokemonSpeed.textContent = `${stats[5].base_stat}`


    //going through the types since usually there are more than 1
    pokemonTypes.innerHTML = types.map(obj =>`
      <span>${obj.type.name[0].toUpperCase() + obj.type.name.slice(1)}</span>
    `).join(" ")
}
  searchButton.addEventListener('click', event => {
    event.preventDefault();
    getPokemon();
  });

  searchInput.addEventListener('keydown', e =>{
    if (e.key === 'Enter'){
      searchButton.click()
    }
  });

