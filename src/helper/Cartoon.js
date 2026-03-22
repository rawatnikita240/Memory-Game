const Cartoon = [
    {
        name:'bulbasaur',
        image:'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/001.png',
    },
    {
        name: 'elephant',
        image:'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/002.png',
    },
    {
        name: 'dianasour',
        image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/003.png',
    },
    {
        name:'boy',
        image:'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/004.png',
    },
    {
        name: 'parrot',
        image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/007.png',
    },
    {
        name:'deer',
        image: 'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/012.png',
    },
    {
        name: 'sloth',
        image:'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/010.png',
    },
    {
        name: 'monkey',
        image:'https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/011.png',
    },
];

const getCartoon =(count = 2) =>{
    const res = [];
    for ( let i =0; i<count; i++){
        res.push({
            name: Cartoon[i].name,
            image: Cartoon[i].image,
            status: '',
        });
        res.push({
            name: Cartoon[i].name,
            image: Cartoon[i].image,
            status: '',
        });
    }

    return res.sort(() => Math.random()- 0.5);
};

export {getCartoon};