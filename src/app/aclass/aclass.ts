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
  selector: 'app-aclass',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './aclass.html',
  styleUrl: './aclass.css',
})
export class Aclass {
  searchQuery: string = '';
  searchResults: Hero[] = [];
  showSearchResults: boolean = false;

  heroes: Hero[] = [
    { 
      id: 'A1', 
      rank: 1, 
      name: 'SWEET MASK', 
      title: 'The Beautiful Hero', 
      stats: ['STR: A', 'SPD: A'], 
      image: 'assets/sweetmask.png', 
      bgImage: 'assets/sweet.gif' 
    },
    { 
      id: 'A2', 
      rank: 2, 
      name: 'IAIN', 
      title: 'The B-Class Hero Samurai', 
      stats: ['STR: A', 'STA: A'], 
      image: 'assets/ian.png', 
      bgImage: 'assets/picture.gif' 
    },
    { 
      id: 'A3', 
      rank: 3, 
      name: 'SNEK', 
      title: 'The Snake Hero', 
      stats: ['TEC: A', 'SPD: B'], 
      image: 'assets/snek.png', 
      bgImage: 'assets/snekman.gif' 
    },
    { 
      id: 'A4', 
      rank: 4, 
      name: 'LIGHTNING MAX', 
      title: 'The Lightning Hero', 
      stats: ['SPD: A', 'PWR: B'], 
      image: 'assets/max.png', 
      bgImage: 'assets/maxdi.gif' 
    },
    { 
      id: 'A5', 
      rank: 5, 
      name: 'GOLDEN BALL', 
      title: 'The Golden Ball Hero', 
      stats: ['TEC: A', 'ACC: S'], 
      image: 'assets/goldenball.png', 
      bgImage: 'assets/dan.gif' 
    },
    { 
      id: 'A6', 
      rank: 6, 
      name: 'SPRING MUSTACHIO', 
      title: 'The Spring Hero', 
      stats: ['TEC: A', 'SPD: B'], 
      image: 'assets/spring.png', 
      bgImage: 'assets/mustach.gif' 
    },
    { 
      id: 'A7', 
      rank: 7, 
      name: 'Death Gatling', 
      title: 'The Gatling Hero', 
      stats: ['STR: B', 'STA: A'], 
      image: 'assets/deathgat.png', 
      bgImage: 'assets/deathgatli.gif' 
    },
    { 
      id: 'A8', 
      rank: 8, 
      name: 'HEAVY TANK LOINCLOTH', 
      title: 'The Heavy Hero', 
      stats: ['STR: A', 'STA: A'], 
      image: 'assets/heavykong.png', 
      bgImage: 'assets/nah.gif' 
    },
    { 
      id: 'A9', 
      rank: 9, 
      name: 'STINGER', 
      title: 'The Stinger Hero', 
      stats: ['SPD: A', 'TEC: B'], 
      image: 'assets/stinger.png', 
      bgImage: 'assets/stingerr.gif' 
    },
    { 
      id: 'A10', 
      rank: 10, 
      name: 'Blue Fire', 
      title: 'The Blue Fire Man', 
      stats: ['INT: A', 'TEC: B'], 
      image: 'assets/blue.png', 
      bgImage: 'assets/bluefire.gif' 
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
