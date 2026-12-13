import type { IconComponent } from './common.types';
import type { TranslationKey } from './i18n.types';

export type JourneyEntry = {
  id: number;
  key: string;
  periodKey: TranslationKey;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  highlightKeys?: TranslationKey[];
};

export type JourneyGroup = {
  id: number;
  key: string;
  titleKey: TranslationKey;
  icon: IconComponent;
  entries: JourneyEntry[];
};
