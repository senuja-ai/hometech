import { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock3,
  Crown,
  Home,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export type PricingStyle =
  | 'cards'
  | 'compact'
  | 'minimal'
  | 'highlighted';

export type BillingPeriod = 'visit' | 'hour';

export interface PricingPlan {
  id: string;
  title: string;
  subtitle?: string;
  price: string | number;
  priceSuffix?: string;
  originalPrice?: string | number;
  badge?: string;
  featured?: boolean;
  icon?: 'home' | 'clock' | 'crown' | 'sparkles';
  features: string[];
  buttonText?: string;
  buttonHref?: string;
  note?: string;
  enabled?: boolean;
}

export interface PricingSectionContent {
  badge?: string;
  heading?: string;
  subtitle?: string;
  plans?: PricingPlan[];
  bottomNote?: string;
  callText?: string;
}

interface PricingProps {
  /**
   * Change the appearance without rewriting the component.
   */
  styleVariant?: PricingStyle;

  /**
   * Optionally provide pricing directly from the parent component.
   * When omitted, pricing comes from the translation file.
   */
  plans?: PricingPlan[];

  /**
   * Show or hide the visit/hour selector.
   */
  showBillingToggle?: boolean;

  /**
   * Default selected billing period.
   */
  defaultBillingPeriod?: BillingPeriod;

  /**
   * Number of columns used on large screens.
   */
  columns?: 2 | 3 | 4;

  /**
   * Optional section background override.
   */
  backgroundClassName?: string;

  /**
   * Optional callback for experiments, analytics, or modal opening.
   */
  onPlanClick?: (plan: PricingPlan) => void;
}

const iconMap = {
  home: Home,
  clock: Clock3,
  crown: Crown,
  sparkles: Sparkles,
};

const styleClasses: Record<
  PricingStyle,
  {
    card: string;
    header: string;
    iconBox: string;
    title: string;
    subtitle: string;
    price: string;
    featureText: string;
    button: string;
  }
> = {
  cards: {
    card:
      'bg-white rounded-2xl border border-steel-100 shadow-sm hover:shadow-xl hover:-translate-y-1',
    header: 'bg-steel-800',
    iconBox: 'bg-steel-600/40',
    title: 'text-white',
    subtitle: 'text-steel-300',
    price: 'text-steel-900',
    featureText: 'text-steel-700',
    button:
      'bg-steel-800 hover:bg-steel-700 text-white',
  },

  compact: {
    card:
      'bg-white rounded-xl border border-steel-200 shadow-sm hover:border-steel-400',
    header: 'bg-white border-b border-steel-100',
    iconBox: 'bg-steel-100',
    title: 'text-steel-900',
    subtitle: 'text-steel-500',
    price: 'text-steel-900',
    featureText: 'text-steel-700',
    button:
      'bg-steel-800 hover:bg-steel-700 text-white',
  },

  minimal: {
    card:
      'bg-transparent rounded-2xl border border-steel-200 hover:bg-white hover:shadow-lg',
    header: 'bg-transparent',
    iconBox: 'bg-white border border-steel-100',
    title: 'text-steel-900',
    subtitle: 'text-steel-500',
    price: 'text-steel-900',
    featureText: 'text-steel-700',
    button:
      'border border-steel-700 text-steel-800 hover:bg-steel-800 hover:text-white',
  },

  highlighted: {
    card:
      'bg-white rounded-2xl border-2 border-mint-500 shadow-lg hover:shadow-2xl hover:-translate-y-1',
    header: 'bg-steel-900',
    iconBox: 'bg-mint-500/20',
    title: 'text-white',
    subtitle: 'text-steel-300',
    price: 'text-steel-900',
    featureText: 'text-steel-700',
    button:
      'bg-mint-500 hover:bg-mint-600 text-white',
  },
};

const columnClasses = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
};

export default function Prices({
  styleVariant = 'cards',
  plans: plansOverride,
  showBillingToggle = false,
  defaultBillingPeriod = 'visit',
  columns = 3,
  backgroundClassName = 'bg-steel-50',
  onPlanClick,
}: PricingProps) {
  const { t } = useLanguage();
  const [billingPeriod, setBillingPeriod] =
    useState<BillingPeriod>(defaultBillingPeriod);

  /*
   * This follows the same temporary translation approach
   * used in your ForHomes component.
   */
  const section = (t as any).prices as
    | PricingSectionContent
    | undefined;

  const plans = useMemo(() => {
    const sourcePlans = plansOverride ?? section?.plans ?? [];

    return sourcePlans.filter(
      (plan: PricingPlan) => plan.enabled !== false,
    );
  }, [plansOverride, section?.plans]);

  const styles = styleClasses[styleVariant];

  function handlePlanClick(plan: PricingPlan) {
    if (onPlanClick) {
      onPlanClick(plan);
      return;
    }

    if (plan.buttonHref) {
      window.location.href = plan.buttonHref;
    }
  }

  return (
    <section
      id="Prices"
      className={`section-pad scroll-mt-20 ${backgroundClassName}`}
    >
      <div className="container-max">
        {/* Section heading */}
        <div className="text-center mb-12">
          {section?.badge && (
            <span className="inline-block bg-steel-100 text-steel-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              {section.badge}
            </span>
          )}

          <h2 className="text-3xl sm:text-4xl font-extrabold text-steel-900 mb-3">
            {section?.heading ?? 'Simple and transparent pricing'}
          </h2>

          <p className="text-steel-500 text-lg max-w-2xl mx-auto">
            {section?.subtitle ??
              'Clear prices before we begin. No hidden charges.'}
          </p>
        </div>

        {/* Optional experimental billing selector */}
        {showBillingToggle && (
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center bg-white border border-steel-200 rounded-xl p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setBillingPeriod('visit')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  billingPeriod === 'visit'
                    ? 'bg-steel-800 text-white'
                    : 'text-steel-500 hover:text-steel-900'
                }`}
              >
                Per visit
              </button>

              <button
                type="button"
                onClick={() => setBillingPeriod('hour')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  billingPeriod === 'hour'
                    ? 'bg-steel-800 text-white'
                    : 'text-steel-500 hover:text-steel-900'
                }`}
              >
                Per hour
              </button>
            </div>
          </div>
        )}

        {/* Pricing cards */}
        <div
          className={`grid sm:grid-cols-2 ${columnClasses[columns]} gap-6 items-stretch`}
        >
          {plans.map((plan) => {
            const Icon =
              iconMap[plan.icon ?? 'home'] ?? Home;

            const cardStyles = plan.featured
              ? styleClasses.highlighted
              : styles;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col overflow-hidden transition-all duration-300 ${cardStyles.card}`}
              >
                {/* Plan badge */}
                {plan.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-flex items-center gap-1 bg-mint-500 text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Card header */}
                <div className={`px-6 pt-7 pb-6 ${cardStyles.header}`}>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${cardStyles.iconBox}`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        plan.featured
                          ? 'text-mint-400'
                          : styleVariant === 'cards'
                            ? 'text-steel-100'
                            : 'text-steel-700'
                      }`}
                    />
                  </div>

                  <h3
                    className={`text-xl font-bold leading-tight ${cardStyles.title}`}
                  >
                    {plan.title}
                  </h3>

                  {plan.subtitle && (
                    <p
                      className={`text-sm mt-1.5 ${cardStyles.subtitle}`}
                    >
                      {plan.subtitle}
                    </p>
                  )}
                </div>

                {/* Card content */}
                <div className="flex flex-col flex-1 px-6 py-6">
                  <div className="mb-6">
                    {plan.originalPrice && (
                      <span className="block text-sm text-steel-400 line-through mb-1">
                        {plan.originalPrice} DKK
                      </span>
                    )}

                    <div className="flex items-end gap-2">
                      <span
                        className={`text-4xl font-extrabold tracking-tight ${cardStyles.price}`}
                      >
                        {plan.price}
                      </span>

                      <span className="text-steel-500 text-sm font-medium pb-1">
                        {plan.priceSuffix ??
                          (billingPeriod === 'hour'
                            ? 'DKK / hour'
                            : 'DKK / visit')}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-7">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={`${plan.id}-${featureIndex}`}
                        className="flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 bg-mint-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-mint-600" />
                        </span>

                        <span
                          className={`text-sm font-medium ${cardStyles.featureText}`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {plan.note && (
                    <p className="text-xs text-steel-400 mb-5">
                      {plan.note}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => handlePlanClick(plan)}
                    className={`mt-auto w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${cardStyles.button}`}
                  >
                    {plan.buttonText ?? 'Book a visit'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom information */}
        <div className="text-center mt-10">
          {section?.bottomNote && (
            <p className="text-steel-500 text-sm">
              {section.bottomNote}
            </p>
          )}

          <a
            href="tel:+4571875494"
            className="inline-flex items-center gap-2 text-steel-700 hover:text-steel-900 font-semibold text-sm mt-3 transition-colors"
          >
            <Phone className="w-4 h-4" />
            {section?.callText ??
              'Questions? Call 71 87 54 94'}
          </a>
        </div>
      </div>
    </section>
  );
}