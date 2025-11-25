import mongoose, { Schema, Document } from 'mongoose';

export interface ICharacter extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  faction: any;
  family: any;
  constitution: any;

  level: number;
  experience: number;
  cultivationRealm: string;
  cultivationProgress: number;

  strength: number;
  agility: number;
  intelligence: number;
  wisdom: number;
  vitality: number;

  gold: number;
  spiritStones: number;

  alchemy: number;
  forging: number;
  combat: number;

  inventory: any[];
  equipment: any;

  currentLocation: string;

  createdAt: Date;
  updatedAt: Date;
}

const CharacterSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 20,
    },
    faction: {
      type: Object,
      required: true,
    },
    family: {
      type: Object,
      required: true,
    },
    constitution: {
      type: Object,
      default: null,
    },

    level: {
      type: Number,
      default: 1,
    },
    experience: {
      type: Number,
      default: 0,
    },
    cultivationRealm: {
      type: String,
      default: 'Reino Mortal',
    },
    cultivationProgress: {
      type: Number,
      default: 0,
    },

    strength: {
      type: Number,
      default: 10,
    },
    agility: {
      type: Number,
      default: 10,
    },
    intelligence: {
      type: Number,
      default: 10,
    },
    wisdom: {
      type: Number,
      default: 10,
    },
    vitality: {
      type: Number,
      default: 10,
    },

    gold: {
      type: Number,
      default: 100,
    },
    spiritStones: {
      type: Number,
      default: 10,
    },

    alchemy: {
      type: Number,
      default: 0,
    },
    forging: {
      type: Number,
      default: 0,
    },
    combat: {
      type: Number,
      default: 0,
    },

    inventory: {
      type: Array,
      default: [],
    },
    equipment: {
      type: Object,
      default: {},
    },

    currentLocation: {
      type: String,
      default: 'Cidade Inicial',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICharacter>('Character', CharacterSchema);
