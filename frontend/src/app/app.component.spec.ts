import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('Creación del componente', () => {
    it('should create the component', () => {
      // Flush the GET triggered by ngOnInit
      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: [] });

      expect(component).toBeTruthy();
    });

    it('should initialize moods as empty array before HTTP response', () => {
      expect(component.moods).toEqual([]);
    });
  });

  describe('ngOnInit / loadMoods()', () => {
    it('should call GET /list on init', () => {
      fixture.detectChanges();

      const req = httpMock.expectOne('http://localhost:3000/list');
      expect(req.request.method).toBe('GET');
      req.flush({ moods: [] });
    });

    it('should populate moods from response', () => {
      const mockMoods = [
        { mood: 'happy', note: 'great day', date_formatted: '2026-04-13', day_of_week: 'Monday' },
        { mood: 'tired', note: 'long week', date_formatted: '2026-04-12', day_of_week: 'Sunday' },
      ];

      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: mockMoods });

      expect(component.moods).toEqual(mockMoods);
      expect(component.moods.length).toBe(2);
    });

    it('should set moods to empty array when response has no moods property', () => {
      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({});

      expect(component.moods).toEqual([]);
    });

    it('should set moods to empty array on HTTP error', () => {
      fixture.detectChanges();
      httpMock
        .expectOne('http://localhost:3000/list')
        .flush(null, { status: 500, statusText: 'Server Error' });

      expect(component.moods).toEqual([]);
    });
  });

  describe('addMood()', () => {
    beforeEach(() => {
      // Consume the ngOnInit GET so tests start with a clean httpMock
      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: [] });
    });

    it('should POST to /add with mood and note', () => {
      component.addMood('happy', 'feeling good');

      const req = httpMock.expectOne('http://localhost:3000/add');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ mood: 'happy', note: 'feeling good' });
      req.flush({ status: 'added' });

      httpMock.expectOne('http://localhost:3000/list').flush({ moods: [] });
    });

    it('should reload moods after successful add', () => {
      const updatedMoods = [{ mood: 'happy', note: 'feeling good', date_formatted: '2026-04-13', day_of_week: 'Monday' }];

      component.addMood('happy', 'feeling good');
      httpMock.expectOne('http://localhost:3000/add').flush({ status: 'added' });
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: updatedMoods });

      expect(component.moods).toEqual(updatedMoods);
    });

    it('should show alert on POST error', () => {
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

      component.addMood('sad', 'bad day');
      httpMock
        .expectOne('http://localhost:3000/add')
        .flush(null, { status: 500, statusText: 'Server Error' });

      expect(alertSpy).toHaveBeenCalledWith('ERROR AL GUARDAR!');
      alertSpy.mockRestore();
    });

    it('should not reload moods on POST error', () => {
      component.addMood('sad', 'bad day');
      httpMock
        .expectOne('http://localhost:3000/add')
        .flush(null, { status: 500, statusText: 'Server Error' });

      httpMock.expectNone('http://localhost:3000/list');
    });
  });

  describe('Template rendering', () => {
    it('should render the title', () => {
      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: [] });
      fixture.detectChanges();

      const h1 = fixture.nativeElement.querySelector('h1');
      expect(h1.textContent).toContain('MOOD TRACKER 3000');
    });

    it('should render a mood item per entry', () => {
      const mockMoods = [
        { mood: 'happy', note: 'great', date_formatted: '2026-04-13', day_of_week: 'Monday' },
        { mood: 'calm', note: 'relaxed', date_formatted: '2026-04-12', day_of_week: 'Sunday' },
      ];

      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: mockMoods });
      fixture.detectChanges();

      const items = fixture.nativeElement.querySelectorAll('[style*="background: pink"]');
      expect(items.length).toBe(2);
      expect(items[0].textContent).toContain('happy');
      expect(items[1].textContent).toContain('calm');
    });

    it('should call addMood when save button is clicked', () => {
      const addMoodSpy = vi.spyOn(component, 'addMood').mockImplementation(() => {});

      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: [] });
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      button.click();

      expect(addMoodSpy).toHaveBeenCalled();
    });

    it('should call loadMoods when refresh button is clicked', () => {
      fixture.detectChanges();
      httpMock.expectOne('http://localhost:3000/list').flush({ moods: [] });
      fixture.detectChanges();

      const loadMoodsSpy = vi.spyOn(component, 'loadMoods').mockImplementation(() => {});
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const refreshButton = buttons[1]; // second button is "ACTUALIZAR LISTA"
      refreshButton.click();

      expect(loadMoodsSpy).toHaveBeenCalled();
    });
  });
});
