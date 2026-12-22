import Link from "next/link";
import Image from "next/image";
import { PVC_PROFILES } from "@/lib/catalog";
import { SHOP_CATEGORIES } from "@/lib/shop";
import { SITE } from "@/lib/site";
import ProfileCard from "@/components/ProfileCard";
import FeaturedWindows from "@/components/FeaturedWindows";
import OrderForm from "@/components/OrderForm";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import ProductArt from "@/components/ProductArt";
import WindowDiagram from "@/components/WindowDiagram";
import LaminationViewer from "@/components/LaminationViewer";
import FAQ from "@/components/FAQ";
import Icon from "@/components/Icon";

const STATS = [
  { to: 13, suffix: " тис", label: "завершених проєктів" },
  { to: 10, suffix: " тис", label: "задоволених клієнтів" },
  { to: 95, suffix: "%", label: "рівень успішності" },
  { to: 120, suffix: "+", label: "професіоналів" },
];

const WHY = [
  { icon: "ruler", title: "Індивідуальні рішення", text: "Підбираємо вікна, двері та скління під конкретні потреби вашого проєкту." },
  { icon: "lock", title: "Надійні конструкції", text: "Сертифіковані матеріали та профільні системи, що витримують час і погодні умови." },
  { icon: "wrench", title: "Професійне встановлення", text: "Досвідчені майстри виконують монтаж точно, акуратно та в узгоджені терміни." },
  { icon: "thermo", title: "Тепло та тиша", text: "Багатокамерні профілі й енергозберігаючі склопакети: менше витрат на опалення, шум знижується до 45 дБ." },
];

const STEPS = [
  { title: "Заявка та консультація", text: "Безкоштовний виїзд на замір і прорахунок вартості. Індивідуальні поради щодо найкращих рішень для вашого дому." },
  { title: "Підтвердження та договір", text: "Узгоджуємо замовлення, фіксуємо деталі та строки. Повторний замір перед підписанням договору." },
  { title: "Виготовлення та монтаж", text: "Вироби виготовляються на заводі. Монтаж виконується сертифікованими спеціалістами з дотриманням усіх норм." },
  { title: "Гарантія та сервіс", text: "Після завершення проєкту забезпечуємо гарантійне обслуговування та підтримку за потреби." },
];

const WORKS = ["1", "4", "6", "7", "9", "2", "3", "5", "8"];

export default function HomePage() {
  return (
    <>
      {/* HERO: простий — текст і одне фото */}
      <section className="relative overflow-hidden">
        <div className="container-x grid gap-10 lg:grid-cols-2 items-center py-12 md:py-20">
          <div className="flex flex-col gap-7">
            <span className="badge badge-accent self-start">Офіційний партнер заводу</span>
            <h1 className="display">Вікна, які <span className="hl">змінюють</span> ваш дім</h1>
            <p className="lead max-w-md">Каталог із цінами, калькулятор і замовлення онлайн. Безкоштовний замір, доставка та монтаж у Києві та області.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/catalog/" className="btn btn-accent">Купити вікна <Icon name="arrow" size={16} /></Link>
              <Link href="/calc/" className="btn btn-outline">Калькулятор</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] lg:aspect-[5/4] overflow-hidden">
            <Image src="/img/photo/house.webp" alt="Сучасний будинок з панорамними вікнами" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="container-x">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-line-2 border-t border-line-2">
            {STATS.map((s) => (
              <div key={s.label} className="py-5 md:py-8 px-3 md:px-8 first:pl-0 flex flex-col items-start sm:flex-row sm:items-center gap-1 sm:gap-5 min-w-0">
                <span className="num whitespace-nowrap text-3xl sm:text-4xl md:text-5xl xl:text-6xl leading-none">{s.to}{s.suffix}</span>
                <span className="small sm:max-w-[120px] leading-snug min-w-0">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* КАТЕГОРІЇ */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Магазин" title="Усе для ваших вікон в одному місці" lead="Вікна на замовлення та супутні товари — з однаковим рівнем сервісу, доставкою та монтажем." />
          <div className="grid gap-5 md:grid-cols-4 md:auto-rows-[300px]">
            <Reveal className="md:col-span-2 md:row-span-2 md:h-full" >
              <Link href="/catalog/" className="card group flex flex-col h-full min-h-[420px] overflow-hidden">
                <div className="relative flex-1 zoom-img">
                  <Image src="/img/photo/window-2.webp" alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                  <span className="badge absolute left-5 top-5">Головне</span>
                </div>
                <div className="p-6 flex items-center justify-between gap-4 relative z-[2]">
                  <div><h3 className="h3 !text-2xl">Металопластикові вікна</h3><p className="small mt-1">{PVC_PROFILES.length} профільних систем, калькулятор, ціни</p></div>
                  <span className="btn btn-primary btn-sm btn-icon shrink-0"><Icon name="arrow" size={18} /></span>
                </div>
              </Link>
            </Reveal>
            {SHOP_CATEGORIES.map((c, i) => (
              <Reveal key={c.id} delay={(i + 1) * 70} className="md:h-full">
                <Link href={`/shop/${c.id}/`} className="card group flex flex-col h-full min-h-[300px] overflow-hidden">
                  <div className="relative flex-1 zoom-img">
                    {c.image ? <Image src={c.image} alt="" fill sizes="(min-width:768px) 25vw, 100vw" className="object-cover" /> : <ProductArt className="absolute inset-0 w-full h-full" />}
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3 relative z-[2]">
                    <h3 className="h3 !text-base">{c.title}</h3>
                    <Icon name="arrow" size={18} className="text-text-3 group-hover:text-ink transition-colors" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-5 flex flex-wrap items-center gap-3 bg-surface px-6 py-4 small">
            <Icon name="door" size={18} className="text-accent-fg" /> <span><b className="text-ink">Ворота</b> — скоро в магазині. Попередній розрахунок: <a href={SITE.phoneHref} className="font-semibold text-ink link-u">{SITE.phone}</a></span>
          </Reveal>
        </div>
      </section>

      {/* ПОПУЛЯРНІ ВІКНА */}
      <section className="section section-soft">
        <div className="container-x">
          <SectionHead eyebrow="Хіти" title="Популярні вікна" lead="Найчастіше замовляють. Натисніть, щоб обрати склопакет, колір і фурнітуру." action={<Link href="/catalog/" className="btn btn-outline">Весь каталог <Icon name="arrow" size={18} /></Link>} />
          <FeaturedWindows />
        </div>
      </section>

      {/* ЧОМУ МИ */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Чому обирають нас" title="Надійність, перевірена тисячами об'єктів" />
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((b) => (
              <div key={b.title} className="flex flex-col gap-3 border-t border-line-2 pt-6">
                <Icon name={b.icon} size={24} className="text-ink" />
                <h3 className="h3">{b.title}</h3>
                <p className="small">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* КАЛЬКУЛЯТОР */}
      <section className="section section-soft">
        <div className="container-x relative grid gap-12 lg:grid-cols-2 items-center">
          <Reveal className="flex flex-col gap-6">
            <span className="eyebrow">Калькулятор</span>
            <h2 className="h2">Налаштуйте вікно за хвилину</h2>
            <p className="lead">Оберіть профіль, конфігурацію й розміри, склопакет, колір та фурнітуру — вартість оновлюється одразу. Готовий розрахунок додайте в кошик.</p>
            <ul className="flex flex-col gap-3">
              {["Профільні системи з характеристиками", "Схема вікна відповідає вашим розмірам і кольору", "Послуги: замір, монтаж, підвіконня, москітна сітка"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Icon name="check" size={18} className="text-ink shrink-0" />{t}</li>
              ))}
            </ul>
            <div><Link href="/calc/" className="btn btn-primary">Відкрити калькулятор <Icon name="arrow" size={18} /></Link></div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card">
              <div className="flex items-center justify-between px-6 py-4 border-b border-line"><p className="font-semibold">Ваш розрахунок</p><span className="chip">Aluplast IDEAL 4000</span></div>
              <div className="grid sm:grid-cols-2 gap-6 p-6 items-center">
                <div className="panel grid place-items-center p-4 h-48"><WindowDiagram cols={["F", "T", "F"]} width={1900} height={1400} color="anthracite" dims maxW={190} maxH={150} /></div>
                <dl className="text-sm flex flex-col gap-3">
                  {[["Розмір", "1900×1400 мм"], ["Склопакет", "Двокамерний 32 мм"], ["Колір", "Антрацит"], ["Фурнітура", "Winkhaus"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-b border-line pb-2"><dt className="text-text-2">{k}</dt><dd className="font-semibold text-right">{v}</dd></div>
                  ))}
                </dl>
              </div>
              <div className="flex items-center justify-between px-6 py-5 bg-surface-2"><span className="text-sm font-semibold">Орієнтовна вартість</span><span className="text-2xl font-bold num">17 800 грн</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ПРОФІЛІ */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Профільні системи" title="Виберіть свою систему" lead="Від базових рішень до енергоефективних систем глибиною 76 мм." action={<Link href="/catalog/" className="btn btn-outline">Усі вікна з цінами <Icon name="arrow" size={18} /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PVC_PROFILES.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 80}><ProfileCard p={p} i={i} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* КОЛІР І ДЕКОР */}
      <section className="section section-soft">
        <div className="container-x flex flex-col gap-10">
          <SectionHead eyebrow="Ламінація та декор" title="Колір, що підкреслює ваш дім" />
          <LaminationViewer />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { img: "/img/decor/painting.webp", title: "Фарбування за шкалою RAL", text: "Будь-який колір профілю, зокрема «металік». Довговічні та екологічно безпечні фарби Zobel Chemie." },
              { img: "/img/decor/glass-decor.webp", title: "Декор скла", text: "Плівковий вітраж усередині склопакета, декоративна розкладка, алмазне гравірування. Гарантія 5 років." },
            ].map((c) => (
              <div key={c.title} className="bg-surface grid sm:grid-cols-[200px_1fr]">
                <div className="relative aspect-[4/3] sm:aspect-auto"><Image src={c.img} alt="" fill sizes="(min-width:640px) 200px, 100vw" className="object-cover" /></div>
                <div className="p-6 flex flex-col gap-2"><h3 className="h3">{c.title}</h3><p className="small">{c.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* НАШІ РОБОТИ */}
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Наші роботи" title="Реалізовані об'єкти" />
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
            {WORKS.slice(0, 6).map((n) => (
              <div key={n} className="relative aspect-[4/3] bg-surface overflow-hidden">
                <Image src={`/img/works/${n}.webp`} alt="Встановлені вікна — наша робота" fill sizes="(min-width:1024px) 400px, 50vw" className="object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ЕТАПИ */}
      <section className="section section-soft">
        <div className="container-x">
          <SectionHead eyebrow="Послідовність замовлення" title="Від заявки до готових вікон" />
          <ol className="grid gap-10 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-3 border-t border-line-2 pt-6">
                <span className="num text-4xl leading-none text-ink/30">0{i + 1}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="small">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ПРО КОМПАНІЮ */}
      <section className="section pt-0">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="bg-surface p-8 flex flex-col gap-4">
            <span className="eyebrow">Про компанію</span>
            <h3 className="h3 !text-2xl">ВІТРАЖ — офіційний партнер заводу {SITE.factory} в Україні</h3>
            <p className="small">Працюємо напряму із заводом-виробником: заводська якість і зрозумілі ціни.</p>
            <div className="mt-auto pt-2"><Link href="/about/" className="btn btn-outline">Дізнатись більше <Icon name="arrow" size={18} /></Link></div>
          </div>
          <div className="bg-surface p-8 flex flex-col gap-4">
            <span className="eyebrow">єВідновлення</span>
            <h3 className="h3 !text-2xl">Державна підтримка пошкодженого житла</h3>
            <p className="small">Допоможемо з документами, підбором, виготовленням і монтажем вікон «під ключ» через Дію.</p>
            <div className="mt-auto pt-2"><Link href="/recovery/" className="btn btn-outline">Дізнатись умови <Icon name="arrow" size={18} /></Link></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div className="flex flex-col gap-6">
            <SectionHead eyebrow="FAQ" title="Часті запитання" lead="Відповіді на те, що нас питають найчастіше. Не знайшли своє — зателефонуйте." />
            <div><Link href="/faq/" className="btn btn-outline">Усі запитання <Icon name="arrow" size={18} /></Link></div>
          </div>
          <FAQ limit={6} />
        </div>
      </section>

      {/* ЗАЯВКА */}
      <section className="section pt-0" id="order">
        <div className="container-x">
          <div className="theme-dark bg-deep grid gap-10 lg:grid-cols-2 p-6 sm:p-10 md:p-16 items-center">
            <Reveal className="relative flex flex-col gap-5">
              <span className="eyebrow">Консультація</span>
              <h2 className="h2">Залишіть заявку — ми передзвонимо</h2>
              <p className="lead">Розрахуємо вартість, підберемо профіль і запишемо на безкоштовний замір. Або зателефонуйте: <a className="font-semibold text-ink link-u" href={SITE.phoneHref}>{SITE.phone}</a></p>
            </Reveal>
            <Reveal delay={80} className="relative bg-surface p-6 md:p-8">
              <OrderForm subject="Заявка на консультацію (головна)" submitLabel="Передзвоніть мені" compact />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
