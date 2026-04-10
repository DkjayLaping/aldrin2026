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
  selector: 'app-bclass',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './bclass.html',
  styleUrl: './bclass.css',
})
export class Bclass {
  searchQuery: string = '';
  searchResults: Hero[] = [];
  showSearchResults: boolean = false;

  heroes: Hero[] = [
    { 
      id: 'B1', 
      rank: 1, 
      name: 'FUBUKI', 
      title: 'Hellish Blizzard', 
      stats: ['ESP: B', 'TEC: A'], 
      image: 'assets/fubuki.png', 
      bgImage: 'assets/fubu.gif' 
    },
    { 
      id: 'B2', 
      rank: 2, 
      name: 'EYELASHES', 
      title: 'The Eyelash Hero', 
      stats: ['SPD: B', 'TEC: B'], 
      image: 'assets/eye.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'B3', 
      rank: 3, 
      name: 'MOUNTAIN APE', 
      title: 'The Mountain Ape Hero', 
      stats: ['STR: B', 'STA: B'], 
      image: 'assets/mountain.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'B4', 
      rank: 4, 
      name: 'LILY', 
      title: 'The Lily Hero', 
      stats: ['SPD: B', 'TEC: C'], 
      image: 'assets/lily.png', 
      bgImage: 'assets/lilygif.gif' 
    },
    { 
      id: 'B5', 
      rank: 5, 
      name: 'GLASSES', 
      title: 'The Support Hero', 
      stats: ['STR: B', 'STA: C'], 
      image: 'assets/support.png', 
      bgImage: 'assets/glas.gif' 
    },
    { 
      id: 'B6', 
      rank: 6, 
      name: 'MIZUKU', 
      title: 'The Athlete Hero', 
      stats: ['SPD: B', 'TEC: B'], 
      image: 'assets/mizuki.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'B7', 
      rank: 7, 
      name: 'SAITAMA', 
      title: 'Caped Baldy', 
      stats: ['STR: ???', 'STA: ???'], 
      image: 'assets/saitama.png', 
      bgImage: 'assets/saitamabig.gif' 
    },
    { 
      id: 'B8', 
      rank: 8, 
      name: 'TRAP TENGU', 
      title: 'The Mask Hero', 
      stats: ['STR: A', 'TEC: A'], 
      image: 'assets/trap.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'B9', 
      rank: 9, 
      name: 'NEEDLE STAR', 
      title: 'The Needle Star Hero', 
      stats: ['TEC: B', 'ACC: B'], 
      image: 'assets/need.png', 
      bgImage: 'assets/giphy.gif' 
    },
    { 
      id: 'B10', 
      rank: 10, 
      name: 'WILD HORN', 
      title: 'The Knight Hero', 
      stats: ['STR: B', 'STA: B'], 
      image: 'assets/Wildhorns.png', 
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
