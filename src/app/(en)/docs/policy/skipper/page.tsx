import { Metadata } from 'next';
import DocPage from '../../DocPage';
import styles from '../../doc.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | Skipper Browser',
  alternates: { canonical: 'https://skipper.pablogarces.dev/privacy' },
  description:
    'Privacy Policy for Skipper Browser, a private web browser with built-in content blocking for iOS and Android, published by Pablo Garces.',
};

export const dynamic = 'force-static';

export default function SkipperPrivacy() {
  return (
    <DocPage
      appName="Skipper Browser"
      title="Privacy Policy"
      lastUpdated="December 3, 2026"
      accentColor="#FF4E45"
    >
      <section>
        <p>
          <strong>Skipper Browser</strong> is a web browser with built-in content blocking, for iOS
          (bundle identifier <strong>com.pglabs.skipper</strong>) and Android (package{' '}
          <strong>com.pgarces.skipper</strong>), published by Pablo Garces. This Privacy Policy
          explains what the app does with your data.
        </p>
        <p>
          <strong>
            Skipper does not collect, transmit, or sell any personal data. There are no accounts, no
            analytics, and no tracking.
          </strong>{' '}
          What follows is the detail behind that sentence, including the two kinds of network
          request the app makes on its own behalf.
        </p>
        <p>
          For any privacy question, contact{' '}
          <a className={styles.link} href="mailto:pasebarona@gmail.com">
            pasebarona@gmail.com
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>1. Data We Collect</h2>
        <p>
          <strong>None.</strong> Skipper has no user accounts, no sign-up, and no login. It contains
          no analytics SDK, no advertising SDK, no crash-reporting service, and no tracking software
          of any kind. No usage data, device identifier, advertising identifier, or diagnostic report
          is sent to us or to anyone else.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>2. What Is Stored On Your Device</h2>
        <p>
          The app saves your settings, your library and your browsing state locally so the app works
          the way you left it. This data stays on your device, is never transmitted to us or to anyone
          else, and is removed when you delete the app.
        </p>

        <h3 className={styles.h3}>Your library</h3>
        <p>
          The videos you save, the videos you watched recently with the position you reached, and
          your queue. The library holds each video&apos;s link, title and playback position, never
          the video itself. Each profile has its own library.
        </p>

        <h3 className={styles.h3}>Settings and browsing state</h3>
        <p>
          Your open tabs and their addresses, your browsing profiles, your search engine, your
          ad-skip and sponsor-skip choices, the blocking level you chose for each site, your list of
          blocked sites, and your audio-sync preference.
        </p>

        <h3 className={styles.h3}>Website data</h3>
        <p>
          When you sign in to a website, that site&apos;s cookies and local storage are kept by the
          browser so you stay signed in, exactly as in Safari, Chrome, or any other browser. This
          lives in the operating system&apos;s own website-data store on your device. Skipper does
          not read it, does not copy it, and does not send it anywhere.
        </p>
        <p>
          Passkeys and saved passwords are handled by the operating system. Skipper never sees them.
        </p>

        <h3 className={styles.h3}>Profiles and private mode</h3>
        <p>
          Profiles keep website data separated, so signing in to two accounts does not mix them.
          Deleting a profile deletes its website data and its library. Private mode uses a
          non-persistent store that is discarded when you close it: it keeps no cookies, no history,
          no cache and no library, and its queue exists only in memory.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>3. Requests Skipper Makes On Its Own</h2>
        <p>
          Apart from loading the websites you open, Skipper contacts other services in only two
          cases.
        </p>

        <h3 className={styles.h3}>Search suggestions</h3>
        <p>
          While you type in the address bar, what you have typed so far is sent to the search engine
          you chose (Google by default, or DuckDuckGo or Bing) so it can suggest searches, as Safari
          and Chrome do. The request carries no cookies, so it is not tied to any account you are
          signed in to. It is never made in private mode, or when what you typed is a web address.
          The search engine&apos;s own privacy policy covers what it does with the request.
        </p>

        <h3 className={styles.h3}>Sponsor segments</h3>
        <p>
          To skip sponsor reads inside videos, Skipper asks the community-run{' '}
          <strong>SponsorBlock</strong> API where they are. This is on by default for the sponsor
          category, and can be turned off in <strong>Settings &rarr; Sponsors inside videos</strong>.
          When it is off, no request is made.
        </p>
        <p>
          <strong>SponsorBlock is not told which video you are watching.</strong> The request carries
          only the first four hexadecimal characters of a SHA-256 hash of the video identifier. That
          prefix matches many different videos, and the answer covers all of them; the app then works
          out which one applies <em>on your device</em>. The service therefore cannot determine what
          you are watching. The identifier itself never leaves your device.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>4. Content Blocking</h2>
        <p>
          Blocking uses Brave&apos;s open-source engine and filter lists that ship inside the app:
          EasyList, EasyPrivacy, EasyList Spanish, the uBlock Origin lists and Brave&apos;s lists. The
          lists are part of the app download and change only when the app is updated. Matching
          happens entirely on your device. No page you visit is sent to us or to any filter-list
          service in order to decide whether to block something.
        </p>
        <p>
          Because trackers are refused before they load, using Skipper generally means{' '}
          <em>fewer</em> third parties receive data about you than in an ordinary browser.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>5. Websites You Visit</h2>
        <p>
          Skipper is a browser, so it displays websites operated by other people. Those sites have
          their own privacy policies and their own data practices, and this policy does not cover
          them. Anything you type into a website, and any account you sign in to, is between you and
          that site.
        </p>
        <p>
          If you make Skipper your default browser, links you tap in other apps open in Skipper as a
          new tab. Nothing else is recorded about them.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>6. Children</h2>
        <p>
          Skipper provides unrestricted access to the open web and is rated accordingly. It is not
          directed at children, and it collects no data from anyone, including children.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>7. Security</h2>
        <p>
          Because nothing is collected, there is no server-side store of your data to breach. Data on
          your device is protected by the operating system&apos;s own app sandbox and by whatever
          device encryption you have enabled.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>8. Your Rights</h2>
        <p>
          There is no account to delete and no data held about you to request, correct, or export.
          Deleting the app removes everything it stored. Individual profiles, along with their
          website data and library, can be deleted inside the app at any time.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>9. Changes</h2>
        <p>
          If the app&apos;s data handling ever changes, this page changes with it, and the date at the
          top is updated.
        </p>
      </section>

      <section>
        <h2 className={styles.h2}>10. Contact</h2>
        <p>
          <a className={styles.link} href="mailto:pasebarona@gmail.com">
            pasebarona@gmail.com
          </a>
        </p>
      </section>
    </DocPage>
  );
}
