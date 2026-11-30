import {
    agora,
    ano,
    carimboDeTempoUnix,
    carimboDeTempoUnixMilissegundos,
    carimboDeTempoUnixParaData,
    dia,
    diaDaSemana,
    diferencaEmDias,
    dormir,
    formatarData,
    horas,
    mes,
    milissegundos,
    minutos,
    monotonicoMilissegundos,
    nomeDiaDaSemana,
    segundos,
    semanaDoAno,
    textoIso8601ParaData,
    textoParaData,
} from ".";

const definicaoAgoraOuTempo = {
    tipoRetorno: 'ObjetoData',
    funcao: agora,
    argumentos: []
}

export const DeleguaModuloTempo = {
    agora: definicaoAgoraOuTempo,
    tempo: definicaoAgoraOuTempo,
    milissegundos: {
        tipoRetorno: 'número',
        funcao: milissegundos,
        argumentos: []
    },
    segundos: {
        tipoRetorno: 'número',
        funcao: segundos,
        argumentos: []
    },
    minutos: {
        tipoRetorno: 'número',
        funcao: minutos,
        argumentos: []
    },
    horas: {
        tipoRetorno: 'número',
        funcao: horas,
        argumentos: []
    },
    dia: {
        tipoRetorno: 'número',
        funcao: dia,
        argumentos: []
    },
    mes: {
        tipoRetorno: 'número',
        funcao: mes,
        argumentos: []
    },
    ano: {
        tipoRetorno: 'número',
        funcao: ano,
        argumentos: []
    },
    carimboDeTempoUnix: {
        tipoRetorno: 'número',
        funcao: carimboDeTempoUnix,
        argumentos: []
    },
    carimboDeTempoUnixMilissegundos: {
        tipoRetorno: 'número',
        funcao: carimboDeTempoUnixMilissegundos,
        argumentos: []
    },
    monotonicoMilissegundos: {
        tipoRetorno: 'número',
        funcao: monotonicoMilissegundos,
        argumentos: []
    },
    dormir: {
        tipoRetorno: 'vazio',
        funcao: dormir,
        argumentos: [
            {
                nome: 'milissegundos',
                tipo: 'número'
            }
        ]
    },
    carimboDeTempoUnixParaData: {
        tipoRetorno: 'ObjetoData',
        funcao: carimboDeTempoUnixParaData,
        argumentos: [
            {
                nome: 'carimboDeTempoUnix',
                tipo: 'número'
            }
        ]
    },
    diaDaSemana: {
        tipoRetorno: 'número',
        funcao: diaDaSemana,
        argumentos: []
    },
    nomeDiaDaSemana: {
        tipoRetorno: 'texto',
        funcao: nomeDiaDaSemana,
        argumentos: []
    },
    semanaDoAno: {
        tipoRetorno: 'número',
        funcao: semanaDoAno,
        argumentos: []
    },
    textoIso8601ParaData: {
        tipoRetorno: 'ObjetoData',
        funcao: textoIso8601ParaData,
        argumentos: [
            {
                nome: 'dataIso8601ComoTexto',
                tipo: 'texto'
            }
        ]
    },
    textoParaData: {
        tipoRetorno: 'ObjetoData',
        funcao: textoParaData,
        argumentos: [
            {
                nome: 'dataComoTexto',
                tipo: 'texto'
            },
            {
                nome: 'formato',
                tipo: 'texto'
            }
        ]
    },
    formatarData: {
        tipoRetorno: 'texto',
        funcao: formatarData,
        argumentos: [
            {
                nome: 'data',
                tipo: 'ObjetoData'
            },
            {
                nome: 'formato',
                tipo: 'texto'
            }
        ]
    },
    diferencaEmDias: {
        tipoRetorno: 'número',
        funcao: diferencaEmDias,
        argumentos: [
            {
                nome: 'data1',
                tipo: 'ObjetoData'
            },
            {
                nome: 'data2',
                tipo: 'ObjetoData'
            }
        ]
    },
}