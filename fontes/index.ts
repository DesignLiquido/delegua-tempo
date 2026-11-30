import * as dayjs from 'dayjs';
import 'dayjs/locale/pt-br';

import customParseFormat from "dayjs/plugin/customParseFormat";
import weekYear from "dayjs/plugin/weekYear";
import weekOfYear from "dayjs/plugin/weekOfYear";

import { TempoErroEmTempoDeExecucao } from './excecoes';
import { ObjetoData } from './objeto-data';

dayjs.extend(customParseFormat);
dayjs.extend(weekYear);
dayjs.extend(weekOfYear);

dayjs.locale('pt');

/**
 * Retorna uma data completa.
 */
export function agora(): ObjetoData {
  return new ObjetoData(dayjs.default());
}

/**
 * Retorna uma data completa.
 */
export function tempo(): ObjetoData {
  return new ObjetoData(dayjs.default());
}

/**
 * Retorna os milissegundos atuais do sistema.
 */
export function milissegundos(): number {
  return dayjs.default().millisecond();
}

/**
 * Retorna os segundos atuais do sistema.
 */
export function segundos(): number {
  return dayjs.default().second();
}

/**
 * Retorna os minutos atuais do sistema.
 */
export function minutos(): number {
  return dayjs.default().minute();
}

/**
 * Retorna a hora atual do sistema.
 */
export function horas(): number {
  return dayjs.default().hour();
}

/**
 * Retorna o dia do mês atual (1-31).
 */
export function dia(): number {
  return agora().dia;
}

/**
 * Retorna o mês atual (1-12).
 */
export function mes(): number {
  return agora().mes;
}

/**
 * Retorna o ano atual.
 */
export function ano(): number {
  return agora().ano;
}

/**
 * Retorna o valor do Carimbo de Tempo Unix (Unix Timestamp).
 * É o valor em segundos desde dia 1º de janeiro de 1970
 * @returns Um valor inteiro com o número de segundos desde 01/01/1970 até hoje.
 * @see https://www.unixtimestamp.com/
 */
export function carimboDeTempoUnix(): number {
  return dayjs.default().unix();
}

/**
 * Retorna o Carimbo de Tempo Unix em milissegundos: o número de milissegundos
 * desde 1º de janeiro de 1970, 00:00:00 UTC.
 * @returns Um valor inteiro com o número de milissegundos desde 01/01/1970 até agora.
 */
export function carimboDeTempoUnixMilissegundos(): number {
  return Date.now();
}

/**
 * Retorna o valor de um relógio monotônico, em milissegundos inteiros.
 *
 * Ao contrário do relógio do sistema, este relógio nunca volta no tempo (por exemplo,
 * quando a hora do computador é ajustada), por isso é o adequado para medir intervalos
 * e tempos limite. O valor em si não tem significado; apenas a diferença entre duas
 * leituras.
 * @returns Milissegundos de um relógio monotônico.
 */
export function monotonicoMilissegundos(): number {
  return Math.floor(performance.now());
}

/**
 * Suspende a execução pelo número de milissegundos informado.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} milissegundos Quantos milissegundos esperar. Valores menores ou iguais a zero não esperam.
 */
export async function dormir(_: any, milissegundos: number): Promise<void> {
  const espera = Number(milissegundos);
  if (!(espera > 0)) return;
  await new Promise<void>((resolver) => setTimeout(resolver, espera));
}

/**
 * Retorna um objeto de data inicializado com um Carimbo de Tempo Unix.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {number} carimboDeTempoUnix O Carimbo de Tempo Unix.
 * @returns {ObjetoData} A data como um objeto ObjetoData.
 */
export function carimboDeTempoUnixParaData(_: any, carimboDeTempoUnix: number): ObjetoData {
  return new ObjetoData(dayjs.unix(carimboDeTempoUnix));
}

/**
 * Retorna o dia da semana atual.
 * @returns 
 */
export function diaDaSemana(): number {
  return dayjs.default().day();
}

/**
 * Retorna o nome do dia da semana atual, em português.
 * @returns {string} O nome do dia da semana (domingo, segunda-feira, etc.).
 */
export function nomeDiaDaSemana(): string {
  return agora().nomeDiaDaSemana;
}

export function semanaDoAno(): number {
  return dayjs.default().week();
}

/**
 * Retorna uma instância de Date do JavaScript da data passada por parâmetro.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {string} dataIso8601ComoTexto A data no formato ISO 8601 a ser convertida como texto.
 * @returns {ObjetoData} A data como um objeto ObjetoData.
 */
export function textoIso8601ParaData(_: any, dataIso8601ComoTexto: string): ObjetoData {
  if (!dataIso8601ComoTexto) {
    throw new TempoErroEmTempoDeExecucao(
      null, // TODO: this.simbolo,
      "Parâmetro de data inválido (vazio ou nulo)."
    );
  }

  const data = dayjs.default(dataIso8601ComoTexto);
  return new ObjetoData(data);
}

export function textoParaData(_: any, dataComoTexto: string, formato: string = "DD/MM/YYYY"): ObjetoData {
  const formatoResolvido = formato.replace("AAAA", "YYYY").replace("AA", "YY");

  if (!dataComoTexto) {
    throw new TempoErroEmTempoDeExecucao(
      null, // TODO: this.simbolo,
      "Parâmetro de data inválido (vazio ou nulo)."
    );
  }

  const data = dayjs.default(dataComoTexto, formatoResolvido);
  return new ObjetoData(data);
}

/**
 * Formata uma data conforme o formato especificado.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {ObjetoData} data A data a ser formatada.
 * @param {string} formato O formato desejado (ex: "DD/MM/AAAA", "AAAA-MM-DD").
 * @returns {string} A data formatada como texto.
 */
export function formatarData(_: any, data: ObjetoData, formato: string = "DD/MM/AAAA"): string {
  if (!(data instanceof ObjetoData)) {
    throw new TempoErroEmTempoDeExecucao(
      null, // TODO: this.simbolo,
      "O primeiro parâmetro de formatarData() deve ser uma data."
    );
  }

  if (typeof formato !== "string") {
    throw new TempoErroEmTempoDeExecucao(
      null, // TODO: this.simbolo,
      "O segundo parâmetro de formatarData() deve ser um texto."
    );
  }

  return data.formatar(formato);
}

/**
 * Calcula quantos dias completos separam duas datas.
 * @param {any} _ O visitante da instrução, normalmente um interpretador.
 * @param {ObjetoData} data1 A primeira data.
 * @param {ObjetoData} data2 A segunda data.
 * @returns {number} A diferença em dias, sempre positiva.
 */
export function diferencaEmDias(_: any, data1: ObjetoData, data2: ObjetoData): number {
  if (!(data1 instanceof ObjetoData) || !(data2 instanceof ObjetoData)) {
    throw new TempoErroEmTempoDeExecucao(
      null, // TODO: this.simbolo,
      "Ambos os parâmetros de diferencaEmDias() devem ser datas."
    );
  }

  return data1.diferencaEmDias(data2);
}
