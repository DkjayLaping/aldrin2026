import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Hero {
  id: string;
  rank: number;
  name: string;
  title: string;
  stats: string[];
  image: string;
  bgImage: string;
}

@Component({
  selector: 'app-cclass',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cclass.html',
  styleUrl: './cclass.css',
})
export class Cclass {
  searchQuery: string = '';
  searchResults: Hero[] = [];
  showSearchResults: boolean = false;

  heroes: Hero[] = [
    { 
      id: 'C1', 
      rank: 1, 
      name: 'LICENSELESS RIDER', 
      title: 'The Cyclist Hero', 
      stats: ['STA: C', 'SPD: C'], 
      image: 'assets/mumen.png', 
      bgImage: 'assets/biker.gif' 
    },
    { 
      id: 'C2', 
      rank: 2, 
      name: 'RED MUFFLER', 
      title: 'The Muffler Hero', 
      stats: ['STR: C', 'TEC: C'], 
      image: 'assets/red.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C3', 
      rank: 3, 
      name: 'ARMORED CHIEF', 
      title: 'The Armored Hero', 
      stats: ['DEF: C', 'STA: C'], 
      image: 'assets/armor.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C4', 
      rank: 4, 
      name: 'GASMASK COWBOY', 
      title: 'The Cowboy Hero', 
      stats: ['TEC: C', 'ACC: C'], 
      image: 'assets/gas.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C5', 
      rank: 5, 
      name: 'GEARSPEAR', 
      title: 'The GearSpear Hero', 
      stats: ['SPD: C', 'TEC: D'], 
      image: 'assets/gear.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C6', 
      rank: 6, 
      name: 'HORSE-BONE', 
      title: 'The Horse Hero', 
      stats: ['STR: C', 'STA: D'], 
      image: 'assets/horse.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C7', 
      rank: 7, 
      name: 'D-PAD', 
      title: 'The Game Hero', 
      stats: ['TEC: C', 'INT: C'], 
      image: 'assets/d.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C8', 
      rank: 8, 
      name: 'FUNERAL SUSPENDERS', 
      title: 'The Suspender Hero', 
      stats: ['STR: D', 'STA: C'], 
      image: 'assets/super.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C9', 
      rank: 9, 
      name: 'BATTERY MAN', 
      title: 'The Battery Hero', 
      stats: ['PWR: C', 'STA: D'], 
      image: 'assets/battery.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'C10', 
      rank: 10, 
      name: 'BUNBUN MAN', 
      title: 'The Rabbit Hero', 
      stats: ['SPD: C', 'JMP: C'], 
      image: 'assets/bun.png', 
      bgImage: 'assets/giphy.gif' 
    }
  ];

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.showSearchResults = false;
      return;
    }

    const query = this.searchQuery.toLowerCase().trim();
    this.searchResults = this.heroes.filter(hero => 
      hero.id.toLowerCase() === query || 
      hero.name.toLowerCase().includes(query) ||
      hero.rank.toString() === query
    );
    
    this.showSearchResults = true;
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.showSearchResults = false;
  }
}