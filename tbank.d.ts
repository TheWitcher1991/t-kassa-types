export declare namespace TBank {
  type ButtonTheme = "accent" | "filled" | "outlined";

  type ButtonThemeTpay = "accent" | "accent-black" | "filled" | "outlined";

  type WidgetType = "sbp" | "tpay" | "bnpl" | "sberpay" | "mirpay";

  type PaymentIntegrationStatus =
    | "CANCELED"
    | "EXPIRED"
    | "NEW"
    | "PROCESSING_ERROR"
    | "PROCESSING"
    | "REFUNDED"
    | "REJECTED"
    | "SUCCESS";

  type IntegrationLang = "ru" | "en";

  type IntegrationTheme = "dark" | "light";

  type PaymentURL = string;

  type AlertInfo = unknown;

  type PaymentStartCallback = (paymentType: WidgetType) => Promise<PaymentURL>;

  interface WidgetDisplayParams {
    gap?: number;
    height?: number;
    radius?: number;
    theme?: {
      default?: ButtonTheme;
      tpay?: ButtonThemeTpay;
      mirpay?: ButtonTheme;
      sbp?: ButtonTheme;
      bnpl?: ButtonTheme;
      sberpay?: ButtonTheme;
    };
  }

  interface IframeIntegrationConfig {
    router?: {
      /**
       * Вызывается в момент получения события на открытие deepLink
       * Стандартное значение: (url) => {window.location.href = url}
       * @param url
       */
      deepLinkRedirectCallback?: (url: string) => Promise<void>;
      /**
       * Вызывается в момент получения события на открытие массива deepLink
       * Требуется для перебора разных приложений. Например, для sberpay
       * Стандартное значение: (links) => {
       *   window.open(
       *       `URL?links=${encodeURIComponent(JSON.stringify(links))}`,
       *       '_blank',
       *     );
       * }
       * URL - url скрипта перебора deepLink
       * @param url
       */
      deepLinksRedirectCallback?: (links: string[]) => Promise<void>;
      /**
       * Вызывается в момент получения события на редирект
       * Стандартное значение: (url) => {window.location.href = url}
       * @param url
       */
      redirectCallback?: (url: string) => Promise<void>;
    };
    language?: {
      /**
       * Вызывается в момент изменения языка из платежной формы
       * @param status
       */
      changedCallback?: (lang: IntegrationLang) => Promise<void>;
    };
    status?: {
      /**
       * Вызывается в момент изменения статуса платежа
       * @param status
       */
      changedCallback?: (status: PaymentIntegrationStatus) => Promise<void>;
    };
  }

  interface PaymentIntegrationConfig {
    /**
     * Срабатывает после загрузки кнопок оплаты (перед отображением)
     * Может быть использован для отображения loader в контейнере
     */
    loadedCallback?: () => void;
    /**
     * Возможность переопределить значение z-index оверлея
     */
    zIndex?: number;
    scroll?: {
      /**
       * Основной элемент страницы с включенным overflow
       * Используется для блокировки скролла во время отображения оверлея
       * Значение по умолчанию — document.body
       */
      elementForBlocking?: HTMLElement;
    };
    router?: {
      /**
       * Вызывается в момент получения события на открытие deepLink
       * Стандартное значение — (url) => {window.location.href = url}
       * @param url
       */
      deepLinkRedirectCallback?: (url: string) => Promise<void>;
      /**
       * Вызывается в момент получения события на открытие массива deepLink
       * Нужен для перебора разных приложений — например, для sberpay
       * Стандартное значение — (links) => {
       *   window.open(
       *       `URL?links=${encodeURIComponent(JSON.stringify(links))}`,
       *       '_blank',
       *     );
       * }
       * URL — url скрипта перебора deepLink
       * @param url
       */
      deepLinksRedirectCallback?: (links: string[]) => Promise<void>;
      /**
       * Вызывается в момент получения события на редирект
       * Стандартное значение — (url) => {window.location.href = url}
       * @param url
       */
      redirectCallback?: (url: string) => Promise<void>;
    };

    dialog?: {
      /**
       * Вызывается в момент получения события exit — пользователь отменил оплату. Например, при нажатии кнопки «Вернуться в магазин» или закрытии модального окна
       * @param url
       */
      closedCallback?: () => Promise<void>;
    };

    status?: {
      /**
       * Флаг открытия overlay при смене статуса
       * Если в процессе оплаты диалог оплаты был закрыт, но произошла смена статуса
       * При значении флага true — откроется диалог и отобразится статус платежа
       * Стандартное значение — true
       */
      openOverlay?: boolean;
      /**
       * Вызывается в момент изменения статуса платежа
       * @param status
       */
      changedCallback?: (status: PaymentIntegrationStatus) => Promise<void>;
    };

    payment?: {
      /**
       * Вызывается в момент получения ошибки в paymentStartCallback во время инициализации платежа
       */
      failedPaymentStartCallback?: (error: Error) => Promise<void>;
    };

    alert?: {
      /**
       * Используется для показа алертов при ошибках
       * Если ошибок нет, используются стандартные алерты
       * @param alert
       */
      showAlertCallback?: (alert: AlertInfo) => Promise<void>;
    };
  }

  interface IntegrationInitConfig {
    terminalKey: string;
    product: "eacq";
    features: {
      addcardIframe?: {
        container?: HTMLElement | null;
        config?: IframeIntegrationConfig;
        paymentStartCallback?: PaymentStartCallback;
      };
      iframe?: {
        container?: HTMLElement | null;
        config?: IframeIntegrationConfig;
        paymentStartCallback?: PaymentStartCallback;
      };
      payment?: {
        container?: HTMLElement | null;
        config?: PaymentIntegrationConfig;
        paymentStartCallback?: PaymentStartCallback;
      };
    };
  }

  interface InstanceSettings {
    product: string;
    bucket: string;
    terminalKey: string;
    terminalSettings: {
      admToggle: any[];
      customization: Dictionary<any>;
      pfToggle: any[];
      bucket: Dictionary<any>;
      payMethods: any[];
    };
    payMethods: any[];
    isOutdated: boolean;
  }

  interface AddcardIframeIntegrationsApi {
    lang: IntegrationLang;
    theme: IntegrationTheme;
    integrations: Map<string, unknown>;

    add(e: unknown, t?: unknown): Promise<void>;
    clear(): Promise<void>;
    create(e: unknown, t?: unknown): Promise<void>;
    get(e: unknown): Promise<unknown>;
    remove(e: unknown): Promise<void>;
    setLang(lang: IntegrationLang): Promise<void>;
    setTheme(theme: IntegrationTheme): Promise<void>;
  }

  interface IframeIntegration {
    config: IframeIntegrationConfig;
    iframeElement: HTMLElement;
    lang: IntegrationLang;
    messenger: any;
    name: string;
    theme: IntegrationTheme;
    onMessageCallback(e: unknown): Promise<void>;
    onProxyMessageCallback(e: unknown): Promise<void>;

    mount(e: unknown, t: unknown): Promise<void>;
    unmount(): Promise<void>;
  }

  interface IframeIntegrationsApi {
    lang: IntegrationLang;
    theme: IntegrationTheme;
    integrations: Map<string, unknown>;

    add(e: unknown, t?: unknown): Promise<void>;
    clear(): Promise<void>;
    create(e: unknown, t?: unknown): Promise<IframeIntegration>;
    get(e: unknown): Promise<unknown>;
    remove(e: unknown): Promise<void>;
    setLang(lang: IntegrationLang): Promise<void>;
    setTheme(theme: IntegrationTheme): Promise<void>;
  }

  interface PaymentIntegration {
    iframeElement: HTMLElement;
    instanceSettings: InstanceSettings;
    lang: IntegrationLang;
    name: string;
    onMessageFromWidgetsCallback(e: unknown): Promise<void>;
    theme: IntegrationTheme;
    widgetsMessenger: any;

    loaded(): Promise<void>;
    mount(e: unknown, t?: unknown): Promise<void>;
    start(e: unknown, t: unknown): Promise<void>;
    tPaySessionFetched(e: unknown): Promise<void>;
    unmount(): Promise<void>;
    updateDisplayParams(e: WidgetDisplayParams): Promise<void>;
    updateWidgetTypes(e: WidgetType[]): Promise<void>;
  }

  interface PaymentIntegrationsApi {
    lang: IntegrationLang;
    theme: IntegrationTheme;
    integrations: Map<string, unknown>;
    overlay?: unknown;
    paymentStartCallback?: PaymentStartCallback;

    add(e: unknown, t?: unknown): Promise<void>;
    clear(): Promise<void>;
    create(e: unknown, t?: unknown): Promise<PaymentIntegration>;
    get(e: unknown): Promise<unknown>;
    remove(e: unknown): Promise<void>;

    lock(): Promise<void>;
    unlock(): Promise<void>;

    mountAllAvailable(e?: unknown, t?: unknown, s?: unknown): Promise<void>;
    start(e: unknown, t?: unknown): Promise<void>;

    setInstanceSettings(settings: InstanceSettings): void;
    setLang(lang: IntegrationLang): Promise<void>;
    setTheme(theme: IntegrationTheme): Promise<void>;
    setPaymentStartCallback: (
      paymentType: (paymentType: WidgetType) => Promise<string>
    ) => Promise<TBank.PaymentURL>;

    updateOverlayInstance(e: unknown): void;
  }

  interface PaymentIntegrationApi {
    addcardIframe: AddcardIframeIntegrationsApi;
    iframe: IframeIntegrationsApi;
    payments: PaymentIntegrationsApi;
    instanceSettings: InstanceSettings;
  }

  class Helpers {
    request<T = any>(
      url: string,
      method: "GET" | "POST" | "PUT" | "DELETE",
      params?: Record<string, any>,
      options?: RequestInit
    ): Promise<T>;
  }

  class Integration {
    init(config: IntegrationInitConfig): Promise<void>;
    setLang(lang: IntegrationLang): Promise<void>;
    setTheme(theme: IntegrationTheme): Promise<void>;
  }

  interface PaymentIntegrationSdk {
    init(config: IntegrationInitConfig): Promise<PaymentIntegrationApi>;
    Helpers: typeof Helpers;
    Integration: typeof Integration;
  }
}

declare global {
  interface Window {
    PaymentIntegration: TBank.PaymentIntegrationSdk;
  }
}

export {};
