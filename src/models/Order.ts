import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
    titulo: string;
    descricao: string;
    dataAbertura: Date;
    status: 'aberta' | 'em andamento' | 'concluída';
    prioridade: 'baixa' | 'média' | 'alta';
    responsavel?: string;
    setorSolicitante: string;
    prazoEstimado?: Date;
    valorServico: number;
}

const OrderSchema: Schema = new Schema({
    titulo: { type: String, required: true },
    descricao: { type: String, required: true },
    dataAbertura: { type: Date, default: Date.now },
    status: { 
        type: String, 
        required: true, 
        enum: ['aberta', 'em andamento', 'concluída'],
        default: 'aberta'
    },
    prioridade: { 
        type: String, 
        required: true, 
        enum: ['baixa', 'média', 'alta'] 
    },
    responsavel: { type: String, required: false }, 
    setorSolicitante: { type: String, required: true },
    prazoEstimado: { type: Date, required: false },
    valorServico: { type: Number, required: true }
});

export default mongoose.model<IOrder>('Order', OrderSchema);