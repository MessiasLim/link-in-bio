import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Erro } from './erro';

describe('Erro', () => {
  it('should render the "under construction" message and the links', async () => {
    await TestBed.configureTestingModule({
      imports: [Erro],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Erro);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toBe('Portfólio em construção');
    expect(element.querySelector('a[href="/"]')?.textContent).toContain('Voltar ao início');

    const githubLink = element.querySelector<HTMLAnchorElement>('a[target="_blank"]');
    expect(githubLink?.getAttribute('href')).toContain('github.com/MessiasLim');
    expect(githubLink?.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
