import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import { MenuBar } from "./components/menu-bar/menu-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, MenuBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('rqs-blog');
}
