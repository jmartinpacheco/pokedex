export interface PokeResponse {
    results: PokeSimple[];
}

export interface PokeSimple {
    name: string;
    url: string;
}

export interface PokeResponseDetail {
    name: string;
    sprites: PokeSprites;
    abilities: PokeAbility[];
    stats: PokeStats[];
    types: PokeTypes[];
    height: number;
    weight: number;
    base_experience: number;
}

export interface PokeSprites {
    front_default: string;
}

export interface PokeAbility {
    ability: {
        name: string;
    };
}

export interface PokeTypes {
    type: {
        name: string;
        url: string;
    };
}

export interface PokeStats {
    base_stat: number;
    stat: {
        name: string;
    };
}

export interface PokeTypeDetailResponse {
    name: string;
    sprites: {
        'generation-viii': {
            'sword-shield': {
                symbol_icon: string;
            };
        };
    };
}
