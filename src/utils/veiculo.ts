// Tipo de veículo do motorista — o backend (enum TipoVeiculo) serializa como número: 0 = carro, 1 = moto.
export type TipoVeiculo = 'carro' | 'moto'

export const TIPO_VEICULO_API: Record<TipoVeiculo, number> = { carro: 0, moto: 1 }

export function tipoVeiculoDaApi(valor?: number | null): TipoVeiculo {
  return valor === TIPO_VEICULO_API.moto ? 'moto' : 'carro'
}

// Declarações exigidas de quem dirige moto (transporte remunerado de passageiro) — a caixa de CNH A/EAR
// e o aceite das regras gravam data no backend (ver Motorista.AceitarRegrasMoto).
export const TEXTO_CNH_EAR = 'Minha CNH é categoria A e tem a observação EAR (exerce atividade remunerada).'

export const TEXTO_REGRAS_MOTO = [
  'Uso capacete em todas as corridas e só levo passageiro que também use capacete.',
  'Levo no máximo 1 passageiro por vez, sempre maior de 18 anos.',
  'Cumpro as regras de transporte por moto da minha cidade e sou responsável pela moto e pelos equipamentos de segurança.',
].join('\n• ')

// O que o motorista faz na plataforma (enum ModalidadeMotorista do backend: 0 = corridas, 1 = entregas, 2 = os dois).
export type Modalidade = 'corridas' | 'entregas' | 'ambos'

export const MODALIDADE_API: Record<Modalidade, number> = { corridas: 0, entregas: 1, ambos: 2 }

// Veículo usado nas entregas (enum CategoriaEntrega do backend, na mesma ordem).
export type VeiculoEntrega = 'moto' | 'carro' | 'furgao' | 'caminhao34' | 'caminhaoTruck'

export const VEICULO_ENTREGA_API: Record<VeiculoEntrega, number> = {
  moto: 0,
  carro: 1,
  furgao: 2,
  caminhao34: 3,
  caminhaoTruck: 4,
}

export const VEICULOS_ENTREGA: { id: VeiculoEntrega; nome: string; icone: 'motorbike' | 'car' | 'van-utility' | 'truck-outline' | 'truck' }[] = [
  { id: 'moto', nome: 'Moto', icone: 'motorbike' },
  { id: 'carro', nome: 'Carro', icone: 'car' },
  { id: 'furgao', nome: 'Furgão', icone: 'van-utility' },
  { id: 'caminhao34', nome: 'Caminhão 3/4', icone: 'truck-outline' },
  { id: 'caminhaoTruck', nome: 'Caminhão truck', icone: 'truck' },
]

export function nomeVeiculoEntrega(valorApi?: number | null): string {
  return VEICULOS_ENTREGA.find((v) => VEICULO_ENTREGA_API[v.id] === valorApi)?.nome ?? 'Veículo'
}

export function veiculoEntregaDaApi(valorApi?: number | null): VeiculoEntrega | null {
  return VEICULOS_ENTREGA.find((v) => VEICULO_ENTREGA_API[v.id] === valorApi)?.id ?? null
}
