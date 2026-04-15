// src/app/s1class/s1class.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface HeroBackground {
  id: string;
  name: string;
  alias: string;
  role: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-s1class',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './s1class.html',
  styleUrl: './s1class.css',
})
export class S1class {
  hero = {
    id: 'S1',
    rank: 1,
    name: 'BLAST',
    title: 'The No.1 Hero',
    class: 'S-Class',
    image: 'assets/blast.png',
    mainBg: 'assets/blast_main.gif',
    
    abilities: [
      'Dimensional Travel',
      'Superhuman Strength',
      'Energy Manipulation',
      'Teleportation',
      'Gravity Control'
    ],
    
    combatStyle: 'Dimensional Combat - Blast fights by manipulating space and dimensions, appearing and disappearing at will. He uses energy blasts and gravity manipulation to overwhelm opponents.',
    
    background: 'Blast is the enigmatic No.1 S-Class hero who rarely appears in public. He operates independently, hunting the "Mysterious Cubes" that grant monster powers. He is the father of Blue and husband to the former No.1 hero\'s sister.',
    
    stats: {
      strength: 'S+',
      speed: 'S+',
      durability: 'S',
      intelligence: 'A',
      technique: 'S',
      energy: 'S+'
    }
  };

  backgrounds: HeroBackground[] = [
    {
      id: 'BG1',
      name: 'YOUNG BLAST',
      alias: 'The Rising Hero',
      role: 'Hero Association Founder',
      description: 'During his early years, Blast was a rising star who quickly climbed to the top of the hero rankings. His mysterious powers and unwavering dedication made him a legend.',
      image: 'assets/blast_young.gif'
    },
    {
      id: 'BG2',
      name: 'BLAST & BLUE',
      alias: 'The Father',
      role: 'Family Man',
      description: 'Blast is the father of Blue, a hero who aspires to follow in his footsteps. Their relationship is distant due to Blast\'s constant missions.',
      image: 'assets/blast_family.gif'
    },
    {
      id: 'BG3',
      name: 'CUBE HUNTER',
      alias: 'The Seeker',
      role: 'Dimensional Investigator',
      description: 'Blast spends most of his time hunting the Mysterious Cubes - artifacts from another dimension that grant monstrous powers to those who touch them.',
      image: 'assets/blast_cube.gif'
    }
  ];
  // Add this method inside your component class
getStatPercent(value: string): number {
  const statMap: { [key: string]: number } = {
    'S+': 100,
    'S': 95,
    'A': 80,
    'B': 65,
    'C': 50,
    'D': 35,
    'E': 20,
    '?': 0,
    '???': 0
  };
  return statMap[value] || 50;
}
}