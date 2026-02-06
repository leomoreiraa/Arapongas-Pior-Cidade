// Tabela completa das 50 cidades mais violentas do país (dados reais do artigo)
const cidadesViolentas = [
    { ranking: 1, nome: "Arapongas", uf: "PR", taxa: 88.8 },
    { ranking: 2, nome: "Santo Antônio de Jesus", uf: "BA", taxa: 88.3 },
    { ranking: 3, nome: "Simões Filho", uf: "BA", taxa: 87.4 },
    { ranking: 4, nome: "Camaçari", uf: "BA", taxa: 82.1 },
    { ranking: 5, nome: "Cabo de Santo Agostinho", uf: "PE", taxa: 81.2 },
    { ranking: 6, nome: "Sorriso", uf: "MT", taxa: 70.5 },
    { ranking: 7, nome: "Altamira", uf: "PA", taxa: 70.5 },
    { ranking: 8, nome: "Macapá", uf: "AP", taxa: 70 },
    { ranking: 9, nome: "Feira de Santana", uf: "BA", taxa: 68.5 },
    { ranking: 10, nome: "Juazeiro", uf: "BA", taxa: 68.3 },
    { ranking: 11, nome: "Teixeira de Freitas", uf: "BA", taxa: 66.8 },
    { ranking: 12, nome: "Salvador", uf: "BA", taxa: 66 },
    { ranking: 13, nome: "Mossoró", uf: "RN", taxa: 63.5 },
    { ranking: 14, nome: "Ilhéus", uf: "BA", taxa: 62.1 },
    { ranking: 15, nome: "Itaituba", uf: "PA", taxa: 61.6 },
    { ranking: 16, nome: "Itaguaí", uf: "RJ", taxa: 61.6 },
    { ranking: 17, nome: "Queimados", uf: "RJ", taxa: 61.2 },
    { ranking: 18, nome: "Luís Eduardo Magalhães", uf: "BA", taxa: 56.5 },
    { ranking: 19, nome: "Eunápolis", uf: "BA", taxa: 56.3 },
    { ranking: 20, nome: "Santa Rita", uf: "PB", taxa: 56 },
    { ranking: 21, nome: "Maracanaú", uf: "CE", taxa: 55.9 },
    { ranking: 22, nome: "Angra dos Reis", uf: "RJ", taxa: 55.5 },
    { ranking: 23, nome: "Manaus", uf: "AM", taxa: 53.4 },
    { ranking: 24, nome: "Rio Grande", uf: "RS", taxa: 53.2 },
    { ranking: 25, nome: "Alagoinhas", uf: "BA", taxa: 53 },
    { ranking: 26, nome: "Marabá", uf: "PA", taxa: 51.8 },
    { ranking: 27, nome: "Vitória de Santo Antão", uf: "PE", taxa: 51.5 },
    { ranking: 28, nome: "Itabaiana", uf: "SE", taxa: 51.2 },
    { ranking: 29, nome: "Caucaia", uf: "CE", taxa: 51.2 },
    { ranking: 30, nome: "São Lourenço da Mata", uf: "PE", taxa: 50.3 },
    { ranking: 31, nome: "Santana", uf: "AP", taxa: 49.4 },
    { ranking: 32, nome: "Paragominas", uf: "PA", taxa: 49.3 },
    { ranking: 33, nome: "Patos", uf: "PB", taxa: 47.5 },
    { ranking: 34, nome: "Paranaguá", uf: "PR", taxa: 47.3 },
    { ranking: 35, nome: "Parauapebas", uf: "PA", taxa: 46.9 },
    { ranking: 36, nome: "Macaé", uf: "RJ", taxa: 46.7 },
    { ranking: 37, nome: "Caxias", uf: "MA", taxa: 46.5 },
    { ranking: 38, nome: "Parnaíba", uf: "PI", taxa: 46.3 },
    { ranking: 39, nome: "Garanhuns", uf: "PE", taxa: 44.9 },
    { ranking: 40, nome: "São Gonçalo do Amarante", uf: "RN", taxa: 44.9 },
    { ranking: 41, nome: "Alvorada", uf: "RS", taxa: 44.8 },
    { ranking: 42, nome: "Jaboatão dos Guararapes", uf: "PE", taxa: 44.6 },
    { ranking: 43, nome: "Duque de Caxias", uf: "RJ", taxa: 44.3 },
    { ranking: 44, nome: "Almirante Tamandaré", uf: "PR", taxa: 44.2 },
    { ranking: 45, nome: "Castanhal", uf: "PA", taxa: 44.2 },
    { ranking: 46, nome: "Campo Largo", uf: "PR", taxa: 43.3 },
    { ranking: 47, nome: "Porto Velho", uf: "RO", taxa: 42.1 },
    { ranking: 48, nome: "Ji-Paraná", uf: "RO", taxa: 41.8 },
    { ranking: 49, nome: "Belford Roxo", uf: "RJ", taxa: 41.8 },
    { ranking: 50, nome: "Marituba", uf: "PA", taxa: 41.6 }
];

function renderCityTable() {
    const container = document.getElementById('city-table-container');
    const table = document.createElement('table');
    table.className = 'city-table';
    table.innerHTML = `
        <thead>
            <tr>
                <th>Ranking</th>
                <th>Cidade</th>
                <th>UF</th>
                <th>Taxa de mortes violentas (por 100 mil)</th>
            </tr>
        </thead>
        <tbody>
            ${cidadesViolentas.map(c => {
                const prClass = c.uf === 'PR' ? 'pr' : '';
                return `<tr class="${prClass}">
                    <td>${c.ranking}</td>
                    <td>${c.nome}</td>
                    <td>${c.uf}</td>
                    <td>${c.taxa}</td>
                </tr>`;
            }).join('')}
        </tbody>
    `;
    container.appendChild(table);
}

window.onload = renderCityTable;
