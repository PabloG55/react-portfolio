import { Metadata } from 'next';
import DocPage from '../../DocPage';
import styles from '../../doc.module.css';

export const metadata: Metadata = {
  title: 'Terms of Use | Skipper Browser',
  alternates: { canonical: 'https://skipper.pablogarces.dev/terms' },
  description:
    'Terms of Use for Skipper Browser, a web browser with built-in content blocking for iOS and Android, published by Pablo Garces.',
};

export const dynamic = 'force-static';

/** What ships inside the app that someone else wrote. Kept in step with the About screen in the app. */
const COMPONENTS = [
  {
    name: 'adblock-rust',
    by: 'Brave Software',
    use: 'The engine that matches requests and page elements against the filter lists.',
    license: 'Mozilla Public License 2.0',
    licenseUrl: 'https://www.mozilla.org/MPL/2.0/',
    source: 'https://github.com/brave/adblock-rust',
  },
  {
    name: 'Brave filter lists',
    by: 'Brave Software',
    use: 'Filter rules.',
    license: 'Mozilla Public License 2.0',
    licenseUrl: 'https://www.mozilla.org/MPL/2.0/',
    source: 'https://github.com/brave/adblock-lists',
  },
  {
    name: 'uBlock Origin filters, scriptlets and resources',
    by: 'Raymond Hill and the uBlock Origin contributors',
    use: 'Filter rules, and the small scripts and placeholder files that some rules call for.',
    license: 'GNU General Public License v3.0',
    licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',
    source: 'https://github.com/gorhill/uBlock',
  },
  {
    name: 'EasyList, EasyPrivacy and EasyList Spanish',
    by: 'The EasyList authors (easylist.to)',
    use: 'Filter rules.',
    license: 'GNU General Public License v3.0 or Creative Commons Attribution-ShareAlike 3.0, at your option',
    licenseUrl: 'https://easylist.to/pages/licence.html',
    source: 'https://github.com/easylist/easylist',
  },
] as const;

export default function SkipperTerms() {
  return (
    <DocPage
      appName="Skipper Browser"
      title="Terms of Use"
      lastUpdated="December 5, 2026"
      accentColor="#FF4E45"
    >
      <section>
        <p>
          These Terms of Use (&quot;Terms&quot;) govern your use of{' '}
          <strong>Skipper Browser</strong> (&quot;Skipper&quot;), a web browser with built-in content
          blocking for iOS (bundle identifier <strong>com.pglabs.skipper</strong>) and Android
          (package <strong>com.pgarces.skipper</strong>), published by Pablo Garces (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;). By downloading, installing, or using Skipper, you agree
          to these Terms. If you do not agree, do not use the app.
        </p>
        <p>
          Our{' '}
          <a className={styles.link} href="https://skipper.pablogarces.dev/privacy">
            Privacy Policy
          </a>{' '}
          explains what the app does with your data (in short: nothing is collected) and is
          incorporated into these Terms by reference.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>1. Not Affiliated With YouTube or Google</h2>
        <p>
          Skipper is an independent app. It is <strong>not affiliated with, endorsed by, or
          sponsored by YouTube, Google LLC, or any website it can open.</strong> YouTube and Google
          are trademarks of Google LLC. Other names of websites and services that appear in the app
          or on this site belong to their owners and are used only to describe what the app works
          with.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>2. Pricing, Free Access, and Future Changes</h2>
        <p>
          Skipper is currently offered <strong>free of charge</strong>, with every feature unlocked.
          It shows no ads of its own.
        </p>
        <p>
          <strong>Free access today does not create an entitlement to continued free access.</strong>{' '}
          We may introduce a paid version, paid features, or a subscription in the future.
        </p>
        <p>If we do:</p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            <strong>You will never be charged without your explicit consent.</strong> Any purchase
            or subscription requires your own confirmation through the App Store or Google Play
            payment flow.
          </li>
          <li className={styles.li}>
            We will make reasonable efforts to tell you in advance, in the app or on this page.
          </li>
          <li className={styles.li}>
            Features that are free today may move to a paid tier. We do not guarantee that any
            specific feature will remain free indefinitely.
          </li>
        </ul>
      </section>

      <section>
        <h2 className={styles.h2}>3. No Account</h2>
        <p>
          Skipper has no accounts and no sign-up. Your settings, library and browsing state are
          stored on your device only, as the Privacy Policy describes. Because we hold nothing,
          we cannot restore anything you lose by deleting the app, a profile, or your device&apos;s
          data. Accounts you sign in to on websites are accounts with those websites, not with us.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>4. Websites and Content You Access</h2>
        <p>
          Skipper is a browser. The websites, videos and other content you open through it are
          provided by third parties, who are solely responsible for them. We do not host, control,
          review, or endorse that content, and we are not responsible for its availability,
          accuracy, legality, or conduct.
        </p>
        <p>
          Your use of each website is governed by that website&apos;s own terms and privacy
          policy. You are responsible for following them, and for any account you hold with them.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>5. Content Blocking and Skipping</h2>
        <p>
          Skipper blocks ads and trackers using filter lists that run on your device, and can skip
          ads and sponsored segments in videos. These features are provided on a best-effort basis:
        </p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Websites change constantly. Some ads or trackers will not be blocked, and blocking can
            occasionally cause a page, a video, sign-in, or checkout to misbehave.
          </li>
          <li className={styles.li}>
            By default, an ad before a video shows a <strong>Skip</strong> button and nothing skips
            until you tap it. You can switch on automatic skipping in Settings.
          </li>
          <li className={styles.li}>
            Strict blocking, which also stops redirects and pop-ups, is off by default and is set
            per site, because it is more likely to break things.
          </li>
        </ul>
        <p>
          You choose whether and where to use these features, and can turn them off at any time.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>6. SponsorBlock</h2>
        <p>
          Skipping sponsored segments uses data from{' '}
          <a className={styles.link} href="https://sponsor.ajay.app/">
            SponsorBlock
          </a>
          , a community project in which viewers mark sponsor reads and other segments inside
          videos.{' '}
          <strong>
            Uses SponsorBlock data licensed under{' '}
            <a className={styles.link} href="https://creativecommons.org/licenses/by-nc-sa/4.0/">
              CC BY-NC-SA 4.0
            </a>{' '}
            from https://sponsor.ajay.app/.
          </strong>
        </p>
        <p>
          The segments are submitted by other people. They can be missing, early or late, and are
          not reviewed by us. Skipping sponsor segments is on by default for the sponsor category
          and can be turned off in Settings.
        </p>
        <p>
          The CC BY-NC-SA 4.0 licence allows non-commercial use. Skipper uses the data while it is
          free. If Skipper ever becomes a paid app, sponsor skipping will continue only with the
          permission of SponsorBlock&apos;s maintainer, or it will be removed.
        </p>
      </section>

      <section id="acknowledgements">
        <h2 className={styles.h2}>7. Open-Source Software</h2>
        <p>
          Skipper is built on open-source software and community data. The following components
          ship inside the app and remain under their own licences, which these Terms do not change:
        </p>
        <ul className={styles.ul}>
          {COMPONENTS.map((c) => (
            <li className={styles.li} key={c.name}>
              <strong>{c.name}</strong>, by {c.by}. {c.use} Licence:{' '}
              <a className={styles.link} href={c.licenseUrl}>
                {c.license}
              </a>
              . Source:{' '}
              <a className={styles.link} href={c.source}>
                {c.source.replace('https://', '')}
              </a>
              .
            </li>
          ))}
        </ul>
        <p>
          The app also includes React Native, Expo, and other open-source libraries published under
          permissive licences such as MIT and Apache 2.0. Copies of the source of the GPL and MPL
          components are available at the links above.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>8. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul className={styles.ul}>
          <li className={styles.li}>
            Use Skipper for any unlawful purpose or in violation of any applicable law.
          </li>
          <li className={styles.li}>
            Use Skipper to access, copy, or distribute content in a way that infringes the rights of
            others.
          </li>
          <li className={styles.li}>
            Reverse-engineer, decompile, or disassemble the app, except as permitted by law or by
            the licence of an open-source component listed above.
          </li>
        </ul>
      </section>

      <section>
        <h2 className={styles.h2}>9. Intellectual Property</h2>
        <p>
          Skipper, including its design, code and branding, is owned by Pablo Garces and protected
          by applicable intellectual property laws, except for the open-source components listed
          above, which belong to their authors. These Terms do not grant you any rights to our
          name, logo, or other brand features.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>10. Disclaimers</h2>
        <p>
          Skipper is provided <strong>&quot;as is&quot;</strong> and{' '}
          <strong>&quot;as available&quot;</strong>, without warranties of any kind, whether express
          or implied, including but not limited to implied warranties of merchantability, fitness
          for a particular purpose, and non-infringement.
        </p>
        <p>
          We do not guarantee that the app will be uninterrupted, error-free, or compatible with
          any particular website, or that any ad, tracker, or segment will be blocked or skipped.
          Websites can change in ways that stop a feature from working, without notice.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>11. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, Pablo Garces and PGLabs shall not be
          liable for any indirect, incidental, special, consequential, or punitive damages, or any
          loss of profits or revenues, whether incurred directly or indirectly, or any loss of data,
          use, goodwill, or other intangible losses resulting from your use of Skipper or of any
          website you access through it.
        </p>
        <p>
          Our total aggregate liability for any claims arising from or related to these Terms or the
          app shall not exceed the amount you have paid us in the twelve (12) months preceding the
          claim, or fifty US dollars (US $50), whichever is greater.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>12. Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless Pablo Garces and PGLabs from any claims, damages,
          losses, or expenses (including reasonable attorney&apos;s fees) arising from your use of
          Skipper or your violation of these Terms.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>13. Termination</h2>
        <p>
          You may stop using Skipper at any time by deleting it, which also removes everything it
          stored. We may stop offering or updating the app at any time.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>14. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. When we make material changes, we will update
          the &quot;Last updated&quot; date at the top of this page. Your continued use of Skipper
          after any changes constitutes acceptance of the updated Terms.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>15. Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of the State of
          North Carolina, United States, without regard to its conflict-of-law provisions. Any
          disputes arising from these Terms or your use of Skipper shall be resolved in the courts
          located in Mecklenburg County, North Carolina.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>16. Contact</h2>
        <p>
          If you have questions about these Terms, contact us at{' '}
          <a className={styles.link} href="mailto:pasebarona@gmail.com">
            pasebarona@gmail.com
          </a>
          .
        </p>
      </section>
    </DocPage>
  );
}
