import { makeAutoObservable, runInAction } from 'mobx';
import { publicApi } from '../api/services';

interface Service {
  id: string | number;
  name: string;
  description: string;
  features: string[];
  highlights: string[];
}

interface Plan {
  id: string | number;
  name: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  oneTimePrice: number | null;
  trialDays: number;
  highlights: string[] | null;
  services: any[];
}

class AppStore {
  audioMuted: boolean = true;
  mobileMenuOpen: boolean = false;
  
  // Public Data
  services: Service[] = [];
  plans: Plan[] = [];
  isPublicDataLoading: boolean = false;
  publicDataFetched: boolean = false;

  // Configurator state
  primaryAccent: string = '#00f2fe';
  shieldColor: string = '#002eff';
  rotationSpeed: number = 1.0;
  complexity: number = 3;
  hologramEnabled: boolean = true;
  levitationEnabled: boolean = true;

  constructor() {
    makeAutoObservable(this);
  }

  toggleAudio = () => {
    this.audioMuted = !this.audioMuted;
  };

  toggleMobileMenu = () => {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  };

  setPrimaryAccent = (color: string) => {
    this.primaryAccent = color;
  };

  setShieldColor = (color: string) => {
    this.shieldColor = color;
  };

  setRotationSpeed = (speed: number) => {
    this.rotationSpeed = speed;
  };

  setComplexity = (complexity: number) => {
    this.complexity = complexity;
  };

  toggleHologram = () => {
    this.hologramEnabled = !this.hologramEnabled;
  };

  toggleLevitation = () => {
    this.levitationEnabled = !this.levitationEnabled;
  };

  private publicDataPromise: Promise<void> | null = null;

  fetchPublicData = async () => {
    if (this.publicDataFetched) return;
    if (this.publicDataPromise) return this.publicDataPromise;

    this.publicDataPromise = (async () => {
      try {
        runInAction(() => {
          this.isPublicDataLoading = true;
        });

        const [servicesRes, plansRes] = await Promise.all([
          publicApi.getServices(),
          publicApi.getPlans()
        ]);

        runInAction(() => {
          this.services = servicesRes.data.services;
          this.plans = plansRes.data.plans;
          this.publicDataFetched = true;
        });
      } catch (err) {
        console.error('Failed to fetch public data', err);
      } finally {
        runInAction(() => {
          this.isPublicDataLoading = false;
        });
        this.publicDataPromise = null;
      }
    })();

    return this.publicDataPromise;
  };
}

export const appStore = new AppStore();
