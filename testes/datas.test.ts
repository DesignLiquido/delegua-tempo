import { agora, ano, dia, diferencaEmDias, formatarData, mes, nomeDiaDaSemana, textoParaData } from '../fontes';
import { DeleguaModuloTempo } from '../fontes/delegua-modulo';
import { TempoErroEmTempoDeExecucao } from '../fontes/excecoes';

describe('Data atual', () => {
    beforeEach(() => {
        // 15/06/2024 foi um sábado.
        jest.useFakeTimers({ now: new Date(2024, 5, 15, 12) });
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test('dia(), mes() e ano()', () => {
        expect(dia()).toBe(15);
        expect(mes()).toBe(6);
        expect(ano()).toBe(2024);
    });

    test('nomeDiaDaSemana()', () => {
        expect(nomeDiaDaSemana()).toBe('sábado');
        expect(agora().nomeDiaDaSemana).toBe('sábado');
        expect(agora().adicionarDias(1).nomeDiaDaSemana).toBe('domingo');
        expect(agora().adicionarDias(2).nomeDiaDaSemana).toBe('segunda-feira');
        expect(agora().adicionarDias(3).nomeDiaDaSemana).toBe('terça-feira');
    });
});

describe('Função formatarData()', () => {
    const data = textoParaData(undefined, '05/06/2024');

    test.each([
        ['DD/MM/AAAA', '05/06/2024'],
        ['AAAA-MM-DD', '2024-06-05'],
        ['DD/MM/AA', '05/06/24'],
        ['DD/MM/YYYY', '05/06/2024'],
        ['DD de MM de AAAA, às dez', '05 de 06 de 2024, às dez'],
        ['DD DD', '05 05'],
    ])('%s', (formato, esperado) => {
        expect(formatarData(undefined, data, formato)).toBe(esperado);
        expect(data.formatar(formato)).toBe(esperado);
    });

    test('Formato padrão', () => {
        expect(formatarData(undefined, data)).toBe('05/06/2024');
        expect(data.formatar()).toBe('05/06/2024');
    });

    test('Parâmetros inválidos', () => {
        expect(() => formatarData(undefined, '05/06/2024' as any, 'DD')).toThrow(TempoErroEmTempoDeExecucao);
        expect(() => formatarData(undefined, null as any, 'DD')).toThrow(TempoErroEmTempoDeExecucao);
        expect(() => formatarData(undefined, data, 10 as any)).toThrow(TempoErroEmTempoDeExecucao);
    });
});

describe('Função diferencaEmDias()', () => {
    const data1 = textoParaData(undefined, '01/01/2024');
    const data2 = textoParaData(undefined, '11/01/2024');

    test('Independe da ordem das datas', () => {
        expect(diferencaEmDias(undefined, data1, data2)).toBe(10);
        expect(diferencaEmDias(undefined, data2, data1)).toBe(10);
        expect(diferencaEmDias(undefined, data1, data1)).toBe(0);
        expect(data1.diferencaEmDias(data2)).toBe(10);
    });

    test('Conta apenas dias completos', () => {
        expect(diferencaEmDias(undefined, data1, data1.adicionarHoras(47))).toBe(1);
    });

    test('Parâmetros inválidos', () => {
        expect(() => diferencaEmDias(undefined, data1, '11/01/2024' as any)).toThrow(TempoErroEmTempoDeExecucao);
        expect(() => diferencaEmDias(undefined, null as any, data2)).toThrow(TempoErroEmTempoDeExecucao);
    });
});

describe('Manifesto do módulo', () => {
    test('Declara as novas funções com os tipos Delégua', () => {
        expect(DeleguaModuloTempo.dia).toMatchObject({ tipoRetorno: 'número', funcao: dia, argumentos: [] });
        expect(DeleguaModuloTempo.mes).toMatchObject({ tipoRetorno: 'número', funcao: mes, argumentos: [] });
        expect(DeleguaModuloTempo.ano).toMatchObject({ tipoRetorno: 'número', funcao: ano, argumentos: [] });
        expect(DeleguaModuloTempo.nomeDiaDaSemana).toMatchObject({ tipoRetorno: 'texto', funcao: nomeDiaDaSemana, argumentos: [] });
        expect(DeleguaModuloTempo.formatarData).toMatchObject({
            tipoRetorno: 'texto',
            funcao: formatarData,
            argumentos: [{ nome: 'data', tipo: 'ObjetoData' }, { nome: 'formato', tipo: 'texto' }],
        });
        expect(DeleguaModuloTempo.diferencaEmDias).toMatchObject({
            tipoRetorno: 'número',
            funcao: diferencaEmDias,
            argumentos: [{ nome: 'data1', tipo: 'ObjetoData' }, { nome: 'data2', tipo: 'ObjetoData' }],
        });
    });
});
