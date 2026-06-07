import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuRetro } from './menu-retro';

describe('MenuRetro', () => {
  let component: MenuRetro;
  let fixture: ComponentFixture<MenuRetro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuRetro],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuRetro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
