import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Hero {
  id: string;
  rank: number;
  name: string;
  title: string;
  stats: string[];
  image: string;
  bgImage: string;
  detailRoute: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  searchQuery: string = '';
  searchResults: Hero[] = [];
  showSearchResults: boolean = false;

  heroes: Hero[] = [
    { 
      id: '01', 
      rank: 1, 
      name: 'BLAST', 
      title: 'The Top Hero', 
      stats: ['STR: ???', 'SPD: ???'], 
      image: 'assets/blasto.png', 
      bgImage: 'assets/blastt.gif',
      detailRoute: '/s1class'
    },
    { 
      id: '02', 
      rank: 2, 
      name: 'TATSUMAKI', 
      title: 'Terrible Tornado', 
      stats: ['ESP: MAX', 'PWR: S'], 
      image: 'assets/tatsumaki.png', 
      bgImage: 'assets/tat.gif',
      detailRoute: '/s1class'
    },
    { 
      id: '03', 
      rank: 3, 
      name: 'BANG', 
      title: 'Silver Fang', 
      stats: ['MTR: S', 'EXP: S'], 
      image: 'assets/bang.png', 
      bgImage: 'assets/banggif.gif',
      detailRoute: '/s1class'
    },
    { 
      id: '04', 
      rank: 4, 
      name: 'KAMIKAZE', 
      title: 'Atomic Samurai', 
      stats: ['SPD: S', 'TEC: S'], 
      image: 'assets/atomic.png', 
      bgImage: 'assets/atom.gif',
      detailRoute: '/s2class'
    },
    { 
      id: '05', 
      rank: 5, 
      name: 'CHILD EMPEROR', 
      title: 'Child Emperor', 
      stats: ['INT: S', 'TEC: S'], 
      image: 'assets/child.png', 
      bgImage: 'assets/child1.gif',
      detailRoute: '/s2class'
    },
    { 
      id: '06', 
      rank: 6, 
      name: 'BOFOI', 
      title: 'Metal Knight', 
      stats: ['FIRE: S', 'TEC: S'], 
      image: 'assets/metal.png', 
      bgImage: 'assets/robot.gif',
      detailRoute: '/s2class'
    },
    { 
      id: '07', 
      rank: 7, 
      name: 'KING', 
      title: 'The Strongest Man', 
      stats: ['LCK: MAX', 'INT: A'], 
      image: 'assets/king.png', 
      bgImage: 'assets/king2.gif',
      detailRoute: '/s3class'
    },
    { 
      id: '08', 
      rank: 8, 
      name: 'ZOMBIEMAN', 
      title: 'Undead Hero', 
      stats: ['REG: S', 'STA: S'], 
      image: 'assets/zombieman.png', 
      bgImage: 'assets/zombie.gif',
      detailRoute: '/s3class'
    }
  ];

  constructor(private router: Router) {}

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.showSearchResults = false;
      return;
    }

    const query = this.searchQuery.toLowerCase().trim();
    this.searchResults = this.heroes.filter(hero => 
      hero.id === query || 
      hero.name.toLowerCase().includes(query) ||
      hero.rank.toString() === query
    );
    
    this.showSearchResults = true;
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.showSearchResults = false;
  }

  // DEBUG: Add console log to verify click works
  goToHeroDetail(route: string): void {
    console.log('CLICKED! Navigating to:', route); // ← ADD THIS LINE
    this.router.navigate([route]);
  }
}