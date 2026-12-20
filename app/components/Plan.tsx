import React from "react";
import Reveal from "./ui/Reveal";

function Plan() {
  return (
    <section
      id="sustainability"
      dir="rtl"
      className="w-full px-4 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-5xl rounded-3xl p-8 shadow-sm sm:p-12">
        <Reveal>
          <div className="mb-8 text-center">
            <p className="heading mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              استدامة المشروع
            </p>
            <h2 className="heading text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
              نضمن{" "}
              <span className="heading marker-underline text-primary">
                استمرارية الأثر
              </span>{" "}
              عبر الشباب
            </h2>
          </div>

          <p className="mx-auto max-w-4xl text-center text-base leading-8 text-slate-700 sm:text-lg">
            إنشاء وتفعيل نادي البوصلة{" "}
            <span className="font-semibold text-primary">(Compass Club)</span>{" "}
            ليكون فضاءً دائمًا يجمع المشاركين بعد انتهاء البرنامج، وينظم لقاءات
            وأنشطة ومبادرات بشكل دوري.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-4">
          <Reveal delay={0}>
            <div className="h-full rounded-2xl border border-primary/15 bg-primary/5 p-5 text-center">
              <h3 className="heading text-lg font-bold text-primary">
                مشاركة فعلية
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                لقاءات دورية للشباب لتنمية المعارف وتبادل الخبرات.{" "}
              </p>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="h-full rounded-2xl border border-primary/15 bg-primary/5 p-5 text-center">
              <h3 className="heading text-lg font-bold text-primary">
                توصيات مؤثرة
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                إطلاق مبادرات مجتمعية يقودها أعضاء نادي البوصلة
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="h-full rounded-2xl border border-primary/15 bg-primary/5 p-5 text-center">
              <h3 className="heading text-lg font-bold text-primary">
                دور مستدام
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                مرافقة القادة الشباب لدعم تأسيس الجمعيات والمشاريع.
              </p>
            </div>
          </Reveal>
          <Reveal delay={210}>
            <div className="h-full rounded-2xl border border-primary/15 bg-primary/5 p-5 text-center">
              <h3 className="heading text-lg font-bold text-primary">
                مجلس استشاري مستدام
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                مجلس استشاري يضمن إشراك الشباب في الشأن المحلي وصناعة القرار
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Plan;
