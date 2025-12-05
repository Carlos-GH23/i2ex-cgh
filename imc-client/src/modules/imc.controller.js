const imcController = {};

imcController.calcular = async ({ kg, altura }) => {
    try {
        const response = await fetch("http://localhost:8081/api-imc/calcular", {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                kg: Number(kg),
                altura: Number(altura),
            }),
        });

        const { data } = await response.json();
        return data;
    } catch (err) {
        console.log(err);
        return 0;
    }
};

export default imcController;