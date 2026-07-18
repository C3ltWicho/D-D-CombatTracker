export type Combatant = {
  id: string;
  name: string;
  initiative: number;
  maxHp: number;
  currentHp: number;
  isPlayer: boolean;
  conditions: string[];
};

export type Encounter = {
  id: string;
  combatants: Combatant[];
  round: number;
  activeIndex: number;
};
