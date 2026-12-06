import type { Banco } from '../../engine/sessao';
import { GERADORES } from '../geradores';
import { CASOS } from './casos';
import { DENGUE, IMUNIZACAO } from './coletiva';
import { BIOSSEGURANCA, PROCESSO_ENFERMAGEM, SINAIS_VITAIS } from './fundamentos';
import { ETICA, SEGURANCA_PACIENTE } from './gestao';
import { ADM_SEGURA, CALCULO } from './medicacao';
import { ADMINISTRACAO } from './administracao';
import { CLINICA, FERIDAS } from './clinica';
import { FARMACOLOGIA } from './farmacologia';
import { PROCEDIMENTOS } from './procedimentos';
import { SUS } from './sus';
import { ALTA_VIGILANCIA, CENTRO_CIRURGICO, IMUNIZACAO_2, SAUDE_MULHER, TRAUMA } from './nivelC';
import { TRIAGEM } from './triagem';
import { PCR, SEPSE } from './urgencia';
import { AVC_IAM, HEMOTERAPIA, NEO_PEDIATRIA, SAUDE_IDOSO } from './nivelD';
import { PCR_2, PROCESSO_2, SAUDE_MENTAL, SEPSE_2, TRANSMISSIVEIS_2, UTI } from './nivelE';
import { CASOS_2 } from './casos2';
import { DIFICEIS } from './dificeis';

export const BANCO: Banco = {
  questoes: [
    ...TRIAGEM,
    ...ADM_SEGURA,
    ...CALCULO,
    ...SINAIS_VITAIS,
    ...BIOSSEGURANCA,
    ...PROCESSO_ENFERMAGEM,
    ...SEGURANCA_PACIENTE,
    ...ETICA,
    ...SEPSE,
    ...PCR,
    ...DENGUE,
    ...IMUNIZACAO,
    ...PROCEDIMENTOS,
    ...FARMACOLOGIA,
    ...CLINICA,
    ...FERIDAS,
    ...SUS,
    ...ADMINISTRACAO,
    ...ALTA_VIGILANCIA,
    ...TRAUMA,
    ...CENTRO_CIRURGICO,
    ...SAUDE_MULHER,
    ...IMUNIZACAO_2,
    ...HEMOTERAPIA,
    ...AVC_IAM,
    ...NEO_PEDIATRIA,
    ...SAUDE_IDOSO,
    ...UTI,
    ...SAUDE_MENTAL,
    ...SEPSE_2,
    ...TRANSMISSIVEIS_2,
    ...PCR_2,
    ...PROCESSO_2,
    ...DIFICEIS,
  ],
  casos: [...CASOS, ...CASOS_2],
  geradores: GERADORES,
};
