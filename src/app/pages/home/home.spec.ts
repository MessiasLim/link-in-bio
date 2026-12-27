import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.classList.remove('light');

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the profile and the links', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('Messias Lima');
    expect(element.querySelectorAll('ul li a')).toHaveLength(4);
    expect(element.querySelectorAll('#social-links a')).toHaveLength(4);
    expect(element.querySelector('a[href="/erro"]')?.textContent).toContain('Portfólio');
  });

  it('should toggle the theme, change the avatar and save the preference', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const avatar = () => element.querySelector('#profile img')?.getAttribute('src');
    const toggle = element.querySelector<HTMLButtonElement>('#switch button')!;

    expect(avatar()).toBe('images/avatar.jpeg');
    expect(document.documentElement.classList.contains('light')).toBe(false);

    toggle.click();
    fixture.detectChanges();

    expect(avatar()).toBe('images/avatar-light.jpeg');
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('light');

    toggle.click();
    fixture.detectChanges();

    expect(avatar()).toBe('images/avatar.jpeg');
    expect(document.documentElement.classList.contains('light')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('should start with the saved light theme', () => {
    localStorage.setItem('theme', 'light');

    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(element.querySelector('#profile img')?.getAttribute('src')).toBe(
      'images/avatar-light.jpeg',
    );
  });
});
