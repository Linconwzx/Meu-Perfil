function People(props) {
    return(
        <div>
            <h2>Meu Perfil</h2>
            <img src={props.foto} alt={props.nome} width={300} height={300} />
            <h2>Nome: {props.nome}</h2>
            <h3>Idade: {props.idade}</h3>
            <h3>Data de Nascimento: {props.nascimento}</h3>
            <h3>Gênero: {props.genero}</h3>
            <h3>Estado Cívil: {props.estado}</h3>
            <h3>Email: {props.email}</h3>
            <h3>CPF: {props.cpf}</h3>
            <h3>Escola: {props.escola} </h3>
            <h3>Curso: {props.curso}</h3>
            <h3>Qualidades: {props.qualidades}</h3>

        </div>
    )
    
}

export default People