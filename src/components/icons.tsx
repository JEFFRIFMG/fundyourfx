// Extracted SVG icons from fundyourfx.io
import * as React from "react";

export function MenuHamburgerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 17H19M5 12H19M5 7H19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StarRatingIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" {...props}>
      <path d="M10 14.2013L13.4762 13.2704L14.9286 18L10 14.2013ZM18 8.08805H11.881L10 2L8.11905 8.08805H2L6.95238 11.8616L5.07143 17.9497L10.0238 14.1761L13.0714 11.8616L18 8.08805Z" fill="#00C89C" />
    </svg>
  );
}

export function Step1ChoosePlanIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 40 40" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <rect x="8" y="8" fill="url(#step1chooseplan-pattern0_14031_620)" />
      <defs>
        <pattern id="step1chooseplan-pattern0_14031_620" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#step1chooseplan-image0_14031_620" transform="scale(0.00833333)" />
        </pattern>
        <image id="step1chooseplan-image0_14031_620" preserveAspectRatio="none" xlinkHref="data:image/png;base64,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" />
      </defs>
    </svg>
  );
}

export function Step2TradeEarnIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 40 40" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <rect x="8" y="8" fill="url(#step2tradeearn-pattern0_14031_629)" />
      <defs>
        <pattern id="step2tradeearn-pattern0_14031_629" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#step2tradeearn-image0_14031_629" transform="scale(0.01)" />
        </pattern>
        <image id="step2tradeearn-image0_14031_629" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAZKADAAQAAAABAAAAZAAAAAAvu95BAAAE0ElEQVR4Ae1dO2/VMBQ+DldsgAorM2wwgCgjCKTOCAQ7j//Q/oJu8AOgEmLk9QfozkOq1DLCCisVsNHehOPb173BduLE9nEuX5Ym9vE5x98X20nzJVcRtqgIXHpQlRxAHQTZWKOCD6uD4/pfrsSWEwIgJCc2OBcQAkIyQyCzdDBCQEhmCGSWDkZIZoQcXh9nlteg0ll8WJ3dLelJpWiJAT3hkzzfkPxWitaPKVr+9FR9ASE+6BlsNRk7FW0ykGcM1a2Lyop+HC/oIqas1pCZDXcretyXDO25UHRajzIQYsa5dSlPOUutjRsM9ZQHQhpAaqr2XTNc/rQvEOJCSKAOhAiA7goJQlzoCNSBEAHQXSFBiAsdgToQIgC6KyQIcaEjUAdCBEB3hQQhLnQE6kCIAOiukCDEhY5AHQgRAN0VEoS40BGoGwnENIZkhd+Mmm9jjZ+j/YcbRkhmpIMQEJIZApmlk80aIoXLv2uXW50eO09MWbER9vQPQjwBq5trXVW9rOsx+/oFQrqid9Tu3dFuv72ipPWka4iPwq8+t+szcVrh16/r4VqXY1pRBV3XuqpeXivaLka0kmyEaDL+lLTFL3fd6SKdmbSp6NbOmN5rX706H7Dx5nP1tdylC9yvl3rK8XWt26iS3o5LWtRS0mQjZKLK63sWcW8nCj9WC/LuXd/Ox7LfeqG+s+97IfwnGyFalRciYe2Dz6pgvkLlFMpPshHSZZqydZJ9nbTVmcr91i7it2aZ8v2N93qtXXgL9wDJ/b9DW7uSTVk1nJIdBl27WJ0eO/G5JyTo2hVwHbQRO/eEBF67+O0opjjiNveERMQuiutkV1lRsh+AU37y6XXSexkPoP+DTxGEZEYhCAEhmSGQWToYISAkMwQySwcjBIRkhkBm6WCEgJDMEMgsHYyQzAhp/F9WXf3xv6rSU/GGEZIK6ZZxkhGin023zKnZrKKfzUbDtEhGCKvygin8+BHR+jDhbs46HSGsytOfsWtOyW2hfWi1oNtquLXJCNGqPP1NQYbqFU9fnRR+3O4Nf9r+qlYLDhdyd+aNV1nu5n61H5+pb9wiqeJwoqvy/FKorVd7J5L9lw1s7XzKk40Qn6RC2oZcu7Q6PWRuJl+TEeKn7Jt9W3ZyBk59d9YUpE1ZrPsdrShngfa1UOr0Nn3pY1Ncvl+dZzHZ576q9PGYPlx5VJ3rk0yMtrW1y/vSe3LCTanTY+Q47XNUFbTKUtaF6cJO+4oWWJa/ym1vd2ofsZHE2tW1OwVPQDe7Nq634/uDG/UyHPshMKor+3z/VzUz9ys65Rde3nomf06n6TeiYmc891dZsQEM7T/pfYgred+R6fI15DqMkMzYAyEgJDMEMksnmzVECpfc1i5MWVJngiUuCLEAI1UMQqSQt8QFIRZgpIpBiBTylrggxAKMVDEIkULeEheEWICRKgYhUshb4oIQCzBSxSBECnlLXBBiAUaqGIRIIW+JO6or++rPmC3tjMV7yj5jFQpbIlDoT6+2tG00S6Hsa0xi4AaF/qX7EKp01nZt82+LLw8cD/H0i0NlX0Wv9fTlm9G0sm+eVem+uMAeCACBGAg0fj+wftWV2zPoGKBI+sR9iCT6htggxACKZBEIkUTfEBuEGECRLAIhkugbYv8FlX0ksyP1quIAAAAASUVORK5CYII=" />
      </defs>
    </svg>
  );
}

export function Step3GetPaidIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 40 40" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <rect x="8" y="8" fill="url(#step3getpaid-pattern0_14031_638)" />
      <defs>
        <pattern id="step3getpaid-pattern0_14031_638" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#step3getpaid-image0_14031_638" transform="scale(0.01)" />
        </pattern>
        <image id="step3getpaid-image0_14031_638" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAZKADAAQAAAABAAAAZAAAAAAvu95BAAAE10lEQVR4Ae2dz2sTQRTH36zVFrQV8SLSCupBRARp1R48erBetAqeBMEfFDz6qyhePEl/0LNQ2/oHiDR6UPTmQURsCyJ68gfYijfFVqXaNuN7iVt31iTsbGJm2nwXws7PNy+fb97M7ibZJcIGAiAAAiAAAiAAAiAAAiAAAiAAAiAAAiAAAiAAAiCw9AmoQm9hxzG9qr6ROrmyUytq5X0zt1tdqC3KEhP4rommlKYJ3md+zlDm1W31K977H0Faz+ijpKmfK7bEGyNfUQJvtaZLEyNqNGr1ryDXdLB7inqkUbQB0v+XAEdL30QLXaFrKisjBeFwbZPUCzFCGtXbc0R0M/vr4Yi5CJFpiue2O2Eh9tUnwMFwVKYvJQt4QxO9Zhe2Vt8NjLhIQNP7r6tpeyBHUxBjEYu7hKLNa3/QoYAUHXHnBUY2CGSpM+BFpM0oRMYdAUW7Az7s2uDOA4wcI7BRIqQxVoisKwKK1iyeh7jyAeOaBCCIycN5DoI4l8B0AIKYPJznIIhzCUwHIIjJw3kOgjiXwHQAgpg8nOcgiHMJTAcgiMnDeQ6COJfAdACCmDyc5yCIcwlMByCIycN5DoI4l8B0oM7MJsvxl1qT/M3WuXqiR7OKpqXX+LDK/YIlbqHtNP+egrcGTU3cdj9nerjhtng75PMErAURMViIXU9H1GcxwcATsXwyoma4YWbnWf145S96waK0JOpYY42spyyJjKfDeTHSsHp5Q31hMS6k6VsLfawFkWmqXDB1s/SwXBvLtb/1lCVrRtJpKgotXEukbD5agbRBwDpCjN7IVJyAdYTEj6ain/xS3qXtV8rmcqxDhHimqnWEFPM/aaQU64/yPAFEiGefBOsI2XdKN/45yTPeSnyNCCsLRU5bl15LC2EL7KMErCNELn9EDaRJ63k6kKZfLfSxFkSuRfHlj3Vp4ew9odfzmfpA2v7LvZ/1lCUXBuVaFE9FF+SMO+lJXvtx3TRXTx08Uw3wf1Lkb9bYChBQheb4Au1QVCUC1lNWlfyq2WEgiGfSQxAI4hkBz9xBhEAQzwh45g4iBIJ4RsAzdxAhEMQzAp65gwiBIJ4R8MwdRMhSF4RvDHi/TlFLkKVN/N3Ig/D9SNqmPG2/YuMsFXuhn8X21pffBfqzITUlBvec1C3ZgD5I2rZc+shm269Y+7y18uy1n9HN85omQ1uylw/e81sqVxatty2P2iyVxpRVio6DOusIkSkrO0ddDatILWTpJt9ouUP8lqlkpaIuSScpl3ay2fYr1j5vrTx7c5oG+RvRg6GtuH/R+qgfScqjNkulrQUpZQx15RPAlFU+w4pagCAVxVm+MQhSPsOKWpCbYMpfzbD5QEDTt4BvMf7JB1/gAx8hKvoY8HHnGGD4QYDXj+cBq3LXD3fgBS8f9wJVR6McJW+Awy0BFuPd7DTdDcYHFZ9oUrdbdzA639H6vDwCKXfYm3tuhaJ+YHFEQFPP2JDKLR2L5yFjzXSZI6XPkUu1PGzv+Ca6GgLga2nm1npKH+G7lki04AEvJprK5njdVgFdDCMjNP6PIFLx56k7h4mfZ8H/5Wjll9yXBI/NC6ml23/ng6dJfk3wk78ytIIysn6nM4VeIAACIAACIAACIAACIAACIAACIAACIAACIAACIAACfhP4Dd8koWiqazVPAAAAAElFTkSuQmCC" />
      </defs>
    </svg>
  );
}

export function ChallengeBadgeCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" id="challengebadgecircle-Layer_2" data-name="Layer 2" viewBox="0 0 237.84 237.84" {...props}>
      <defs />
      <path d="M118.92,237.84C53.35,237.84,0,184.5,0,118.92S53.35,0,118.92,0s118.92,53.35,118.92,118.92-53.35,118.92-118.92,118.92ZM118.92,20c-54.55,0-98.92,44.38-98.92,98.92s44.38,98.92,98.92,98.92,98.92-44.38,98.92-98.92S173.47,20,118.92,20Z" />
      <path d="M140.42,69.22v98.21h-20v-62.86c-10.04,9.26-18.5,13.04-29.78,13.94v-20c5.56.02,19.85-1.63,25.53-29.29h24.25Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 8" fill="none" {...props}>
      <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChallengeBadgeRingIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" id="challengebadgering-Layer_5" data-name="Layer 5" viewBox="0 0 237.84 237.84" {...props}>
      <defs />
      <path d="M118.92,237.84C53.35,237.84,0,184.5,0,118.92S53.35,0,118.92,0s118.92,53.35,118.92,118.92-53.35,118.92-118.92,118.92ZM118.92,20c-54.55,0-98.92,44.38-98.92,98.92s44.38,98.92,98.92,98.92,98.92-44.38,98.92-98.92S173.47,20,118.92,20Z" />
      <path d="M154.63,104.35l-.05.37c-2.48,17.58-20,28.57-36.29,38.11h34.13v22.72h-77.17l.05-8.45c.04-6.69,2.7-13.13,7.51-17.78,5.42-5.25,13.16-9.77,21.57-14.67,11.16-6.52,26.43-15.42,27.68-22.94.37-3.83-.22-6.7-1.77-8.53-2.03-2.39-5.52-3.07-6.27-3.11h-12.18c-5.69.69-9.12,3.24-11.07,8.24-1.53,3.95-1.56,7.94-1.55,8.68h-22.73c-.32-15.1,8.16-37.07,33.61-39.58l1.12-.06h12.9c5.02,0,15.49,2.22,22.94,10.51,4.25,4.72,9,13.15,7.58,26.5Z" />
    </svg>
  );
}

export function ChallengeLightningIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" id="challengelightning-Layer_8" data-name="Layer 8" viewBox="0 0 237.84 237.84" {...props}>
      <defs />
      <path d="M173.59,94.07l-22.17-4.36,20.58-62.72L181.07-.65h-48.71l-3.89,5.32L49.54,112.74l-22.39,30.65,37.07,8.13,21.34,4.69-19.33,52.72-10.37,28.27h49.52l3.42-4.27,79.34-99.08,25.53-31.88-40.08-7.88ZM89.46,217.45l29.11-79.35-49.04-10.77L148.47,19.28l-29.31,89.32,49.65,9.78-79.35,99.08Z" />
    </svg>
  );
}

export function ChallengeQuestIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" id="challengequest-Layer_10" data-name="Layer 10" viewBox="0 0 237.84 237.84" {...props}>
      <defs />
      <path d="M33.69,237.84v-22.85l22.84-29.74h-2.06c-6.21,0-11.26-5.05-11.26-11.26s5.05-11.26,11.26-11.26h6.65c-.35-1.84-.8-3.82-1.35-6.01-1.52-6.04-3.76-11.81-6.13-17.92l-.05-.14c-6.51-16.78-13.89-35.79-6.61-61.23,3.24-11.3,9.76-21.85,19.4-31.34,4.42-4.36,9.51-8.55,15.53-12.78.02-.29.04-.59.07-.89,1.27-15.35,9.17-26.93,21.15-31.01l.18-.07c2.68-.89,5.47-1.35,8.31-1.35h18.72v25.53c7.96.95,12.93,3.2,18.41,8.2.65.59,1.08.98,1.79,1.5.25.17,1.67.83,2.35,1.16l.14.06c1.56.73,3.93,1.84,6.33,3.29,10.61,6.44,20.2,15.88,29.32,28.85l1.52,2.16c2.18,3.09,3.33,6.72,3.33,10.48,0,6.84-3.77,13.05-9.83,16.2-.93.49-1.67,1.24-2.11,2.18-.2.42-1.14,2.37-1.14,2.37-3,6.33-9.48,10.43-16.5,10.43-3.2,0-6.37-.86-9.16-2.48l-2.28-1.33c-2.23-1.3-4.17-2.61-5.82-3.74-.77-.52-2.6-1.77-3.6-2.32-.84.5-2.18,1.42-2.7,1.78,0,0-.67.46-.85.58,11.2,11.71,19.67,22.93,25.85,34.24,3.31,6.07,7.28,14.15,9.11,23.59h8.57c6.21,0,11.26,5.05,11.26,11.26s-5.05,11.26-11.26,11.26h-1.98l15,19.52,8.11,10.56v22.51H33.69ZM175.76,215.33l-18.38-23.93-.07-.13c-1.04-1.9-1.9-3.92-2.57-6.01h-71.87c-.66,1.97-1.51,3.94-2.58,5.98l-.08.15-18.39,23.95h113.95ZM151.26,162.74c-1.5-4.85-3.78-9.33-5.68-12.82-9.36-17.16-23.89-31.63-36.86-43.52l-.62-.57-.35-16.95h13.57c1.73,0,3.84-1.45,6.28-3.13,3.85-2.64,8.65-5.93,15.31-5.93.93,0,1.87.07,2.81.2,5.52.75,9.63,3.54,13.59,6.23.88.6,1.78,1.21,2.69,1.8,1.94-3.61,4.25-6.33,6.99-8.22-6.84-9.37-14.01-16.38-21.35-20.83-1.3-.79-2.72-1.46-4.22-2.16-2.11-.99-4.29-2.02-6.23-3.44-1.69-1.24-2.77-2.23-3.64-3.02-2.04-1.86-2.53-2.3-8.42-2.71-1.05-.07-2.18-.11-3.54-.11-1.47,0-2.95.04-4.44.08-1.53.04-3.05.08-4.56.08-1.06,0-2.02-.02-2.93-.07l-1.87-.09v-23.02c-2.08,2.39-3.13,6.4-3.4,9.76-.11,1.29-.06,2.62,0,4.03.08,2.16.16,4.38-.32,6.65l-.17.81-.7.44c-14.38,9.01-29.73,20.49-34.58,37.39-5.19,18.15.22,32.11,5.96,46.89,2.53,6.53,5.15,13.28,7.03,20.69,1.1,4.36,1.86,8.07,2.35,11.53h67.33Z" />
      <path d="M194.49,205.97l-17.43-22.69h5.97c5.13,0,9.29-4.16,9.29-9.29s-4.16-9.29-9.29-9.29h-10.22c-1.59-9.68-5.62-18.08-9.19-24.62-7.39-13.53-17.19-25.28-27.18-35.53,1.02-.64,1.95-1.28,2.8-1.86,1.2-.83,2.98-2.05,3.75-2.32.78.15,3.18,1.77,4.78,2.86,1.65,1.13,3.54,2.41,5.7,3.66l2.29,1.33c8.24,4.8,18.81,1.51,22.89-7.1.43-.89.81-1.7,1.13-2.37.63-1.33,1.68-2.41,2.98-3.08,5.63-2.93,8.77-8.62,8.77-14.46,0-3.21-.96-6.48-2.97-9.35l-1.51-2.16c-8.97-12.75-18.36-22-28.73-28.3-2.24-1.36-4.4-2.38-6.15-3.2-1-.47-2.37-1.11-2.81-1.41-.8-.59-1.28-1.02-1.95-1.64-5.55-5.05-10.34-7.08-19.05-7.88V1.97h-16.75c-2.61,0-5.2.42-7.68,1.24l-.04.02c-11.29,3.77-18.75,14.75-19.96,29.37-.06.61-.08,1.2-.11,1.77-5.23,3.63-10.86,7.99-16.06,13.12-9.39,9.25-15.75,19.51-18.89,30.48-7.1,24.79.15,43.49,6.55,59.98,2.42,6.22,4.7,12.1,6.26,18.29.81,3.19,1.39,5.96,1.78,8.46h-8.98c-5.13,0-9.29,4.15-9.29,9.29s4.16,9.29,9.29,9.29h6.05l-17.42,22.69-7.44,9.69v20.22h166.54v-19.87l-7.7-10.03ZM79.68,151.69c-6.16-24.38-20.64-41.8-12.97-68.61,5.01-17.48,20.71-29.3,35.42-38.52.73-3.43,0-7,.3-10.43.39-4.75,2.34-11.6,7.33-13.28v24.83c.94.05,1.89.06,2.83.06,2.98,0,6.03-.17,9-.17,1.24,0,2.47.03,3.68.11,9.01.62,7.13,1.72,13.09,6.1,3.08,2.28,7.02,3.52,10.3,5.51,9.29,5.64,16.97,14.29,23.17,23.1-4.3,2.24-7.03,6.13-9.03,10.44-5.76-3.35-10.34-7.93-17.35-8.88-.87-.12-1.72-.18-2.54-.18-10.45,0-16.04,9.06-21.59,9.06h-11.57l.29,14.1c14,12.83,28.1,27.24,37.26,44.03,2.69,4.93,5.18,10.21,6.54,15.73h-71.65c-.52-4.39-1.45-8.75-2.53-13.02ZM57.83,217.3l20.72-26.98c1.17-2.23,2.16-4.56,2.88-7.03h74.79c.67,2.47,1.61,4.81,2.82,7.03l20.72,26.98H57.83Z" />
    </svg>
  );
}

export function AngleDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="angle-down" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg="" {...props}>
      <path fill="currentColor" d="M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
    </svg>
  );
}

export function VideoVerifiedShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" fill="none" {...props}>
      <mask id="videoverifiedshield-mask0_40001263_1759" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0">
        <rect fill="#D9D9D9" />
      </mask>
      <g mask="url(#videoverifiedshield-mask0_40001263_1759)">
        <path d="M7.00004 13.417L2.80004 10.267C2.65421 10.16 2.53997 10.0239 2.45733 9.85866C2.37469 9.69338 2.33337 9.51838 2.33337 9.33366V2.33366C2.33337 2.01283 2.44761 1.73817 2.67608 1.5097C2.90455 1.28123 3.17921 1.16699 3.50004 1.16699H10.5C10.8209 1.16699 11.0955 1.28123 11.324 1.5097C11.5525 1.73817 11.6667 2.01283 11.6667 2.33366V9.33366C11.6667 9.51838 11.6254 9.69338 11.5427 9.85866C11.4601 10.0239 11.3459 10.16 11.2 10.267L7.00004 13.417ZM7.00004 11.9587L10.5 9.33366V2.33366H3.50004V9.33366L7.00004 11.9587ZM6.38754 8.75033L9.68337 5.45449L8.86671 4.60866L6.38754 7.08783L5.16254 5.86283L4.31671 6.67949L6.38754 8.75033Z" fill="white" />
      </g>
    </svg>
  );
}

export function VideoPayoutCardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="none" {...props}>
      <path d="M0.668335 3H7.00167C7.09007 3 7.17486 3.03512 7.23737 3.09763C7.29988 3.16014 7.335 3.24493 7.335 3.33333V6.66667C7.335 6.75507 7.29988 6.83986 7.23737 6.90237C7.17486 6.96488 7.09007 7 7.00167 7H1.00167C0.913263 7 0.828478 6.96488 0.765966 6.90237C0.703454 6.83986 0.668335 6.75507 0.668335 6.66667V3ZM1.00167 1H6.00167V2.33333H0.668335V1.33333C0.668335 1.24493 0.703454 1.16014 0.765966 1.09763C0.828478 1.03512 0.913263 1 1.00167 1ZM5.00167 4.66667V5.33333H6.00167V4.66667H5.00167Z" fill="white" />
    </svg>
  );
}

export function FeatureTrustedSince2021ImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" fill="none" {...props}>
      <rect fill="url(#featuretrustedsince2021image-pattern0_14031_1110)" />
      <defs>
        <pattern id="featuretrustedsince2021image-pattern0_14031_1110" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#featuretrustedsince2021image-image0_14031_1110" transform="scale(0.03125)" />
        </pattern>
        <image id="featuretrustedsince2021image-image0_14031_1110" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAACshmLzAAADRElEQVRYCe1WTUhUURT+7ntvxj9UEFIcgzLCwIUkokQqBBZClBtp06YfWgQtJDdRUUwEgYugNkEFropI20RRgRpBJZFZmzYRwRhZCJVFkdGM7/bdN++N772ZN87f0gOPc8+55/e7954ZYI2KQWCHXA/1FUFawb69chAJfOQ3hx65p9A4oiDHXtkKEzMQqLT9f7GQNrwQsXzjFYCAFJC45UquclbDwO18kyv7/AvowUH6tSlnH3XxKPb7dKuK+R1Bh6wUlXjPqJGMkSXm5RJaMCv+ZNzPoMwLgfJanA3piIQNIMTP4rrNlRxCU7gGpzPkCVTlhEBNv6yTJo5K4DwjpRVNPa9EipYpnwpLXF2cFD9T2oCFy2/FonavbNYT2ElNN4NtFAJdUqJixSKn1RKtXtI/pgk8M4GJHw/EnN/TU8C6AblPSJykUbvacDpT3CG/3pFz2Wcjs3y+5xbui3tue2u9gV0vG/jAZLSzk3PBzi2Fhxexz67ifLLNn8bFvErMq5MkvQybCJXKnSSnitLLIfa0mWG9BVQIPE0YfEZAk4LA03Fp5VjkC57H7MZWOqai9YDs0yQmPYfvIFEqLtH99oaYtvO7ILc1Ww/JS0RgSBXhIGFZlUa+8HpUeOaEBwGrhqjUOufxiBu7nCqZ21NpITJDTMxcRz8jKfcUpQ0VRIVZFceAoeOxwSuqc9Kpqac4dV45130dUyqmP7mqIh0Bu7a+IdkQT+AdxVpbVRgT+K79w5Yn18TXTAHSEbCtpi6LBSIwZnXOTlX3DiKK5yobGsaCkqtUDBVMdI47F7AIHg/OsEoB/OWrt25MMU8QqC+4AN1AQzbnXPZYe9YYWY+ACDSmJiKzWUAQEms+5CoXUwAvYJ3TpXMK+cr0S8VwfN18NQTKraHDKBYS9PTIAgvUCyJSH7Cv/MrcCf3rwGeoDInAIo8BOq0szrUt3y0z0HHzDBpbJBo1DZ3UP1RP1mOf9PvmT+qWsyPAOcAOjttnvkwgxvmn/OLoCfHKCsKpHk2CouTdR0bkNtPEMO0H6adZfhJ33An9a3W0gRTl78Lncmw3NYhwFd5cOSZ+Bxq7Ng6PyGoi0S4TMCN/MR3leHdtry09CPwH8+M63DtNaEIAAAAASUVORK5CYII=" />
      </defs>
    </svg>
  );
}

export function Feature24hDailyRewardsImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" fill="none" {...props}>
      <rect fill="url(#feature24hdailyrewardsimage-pattern0_14031_1115)" />
      <defs>
        <pattern id="feature24hdailyrewardsimage-pattern0_14031_1115" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#feature24hdailyrewardsimage-image0_14031_1115" transform="scale(0.03125)" />
        </pattern>
        <image id="feature24hdailyrewardsimage-image0_14031_1115" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAACshmLzAAAD+klEQVRYCe1WWWhUZxT+/rvM3IkLIubVuKTY1g2XKhGDFsQXKRKt1iKI+BCKoCKWRinKxcSlNShIoVRBFGpbTSkKCipFIlQhRsUHY0VFxQcffDDGSJbZfr9zlzF3vJOYvtSHOTD895zznfW/59wBylTuwP/cAfWf4s/Xo5HAduTxaWDfgSx+QJt6NVx/QycgwWzMgIUbaFV9WKgnQeEiNKqLgj0gZikxT7BYO0xuNpPswN+qqwgXYY0IF2G0gVp9gMHFwTG0op+OLT6figkulh8hg9MA7QSbx6/oQycT3i/KUlQ6gYX4joG+DQzpWGnksIb83FLO2JnPUIvVHlbjT+Kkww0sZFMpm5IJWCbWmtQGv0fiwFSYX5CZBZ2PCXiLGMEaFh4XsArrRBZH0tJYSlisl/lr7ZWheohKJgI+lMefRpZYx+SFsADPXsEQ+zgqmUDSxknGnqkkCFAlDhI22smGTiOn12xJ1kBbr2ATqJKAnr3GiVIJlLyCzgtodpJoZifgWPhSnL3sxW+2hVvSCU8enMInBZdAe+c8/CFYJvsV5Zpn08sL6rDI4kgKGpSq1+rR6R7MqKxE280jKjNxha7KAb+z4poiw2tZA18/a1FPp67Sidcac+0k7jw8OfhuGDKBoiA+62pj8j0sp3EdBWm28fz9j3EWrsrH4svCQTowrCuo2apT+R6s4Wgt4Ns9iauJ08+pUMjxWXbFP04ap1qPc2W/J8UmMKde2xyjycnXeCLOyFekTDQyaD0nbWQwWuHkRU+Nbo7iTy+ew+1oUenF67WTSaGqL4dH8hIX5xVJQCpMZdHIijZS0X75sFpUu0lXcrtdpuE0MRYDJvHOKTqhAfrr/Q6WXP1RdX++WV+lahZ/zePGoqnFVWnBCg3YA1qNUjhjWdjGGU+ZJvYIIGXjEPlpnH9v9rmi/bOIj9HPG5mFKz5sE/upT9HPzq4u+WC9pUICy7ZjNgFLuTjAJDBC47rAKFshPE94QQL9e/EmVokPx8bNAfjlXzToqSIXolufkgY3K9MJdjeyFfDaxIp7eOepUD7M0xHvyQq8yvQX1rLcE8vwqdCBv/aqW6zwonRAKnVy/LSSuE6PhpWzlbJiC50YimfyP3th8qjx7GhPX+fO7FW3/fCRd4DVj0Edne4jqJct2ymgTxS+p+yoBLOl/b4TuddBeeIOteyGy5Yqfica6bObk7WLg7syDC5nZApCRf0v2u59jmozh8fHXX+mNzTpurzCFmIWebjwdQ+NfE+aI3KJV3nwxA51SVT1rq5IJzB+QhoPXVfJlzpCsQlEEEXMN/v0hJz8WQOm8N2Yzr9eGZ53mdy/eY0rxxrUsyKTMlvuwIfdgTe6ETZyQ5d9yQAAAABJRU5ErkJggg==" />
      </defs>
    </svg>
  );
}

export function FeatureNoConsistencyRulesImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" fill="none" {...props}>
      <rect fill="url(#featurenoconsistencyrulesimage-pattern0_14031_1120)" />
      <defs>
        <pattern id="featurenoconsistencyrulesimage-pattern0_14031_1120" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#featurenoconsistencyrulesimage-image0_14031_1120" transform="scale(0.03125)" />
        </pattern>
        <image id="featurenoconsistencyrulesimage-image0_14031_1120" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAACshmLzAAAEtElEQVRYCe1VW2hcRRj+Zs85myzNxVYTaEypSKnVqpFWUpo2aUxoK2nUIA0RFS0+pIoRvCAUKenaPPgiVfFCDV6Kl9gQX6Sk8UZYkkCNoQ0t6YMaFEXrtVWTpiRp9/x+c3bn9OxmdxPpawbm/PP/8/33mTnA4riSCmyUNdDzCob6X7obJQILT1OnlvN2zqs49fiHcwQKMe4fQExNe9IFfBYeQLVsor0PILgup13BOAN5EENqOCcuuRlaCAibZR8dD83rXBtTWMXvMersXYjt+StQLdvp+NOFGJuDCaEeA6p/jjwgyB3ABikK5bGkQInR0QpiGNKcvOCMO4sbMawmAiopSzuFS2MiS3CQznznc7wBD1HF4nzXU02LRimUiY1XeSIfTjPts1krUFIrBTNhTGqkzpjG/NSTfO/EZ6pR7xdtkz4Gd6cpTTp+wkI++tSMxqaPrIfQLUR52AEc1ihPU+apedtBZ9hG00QR7jHGJorRyP0mx8Fr6XjNlzhYYbDpNGsLwiGsRIbwrDj2/9yrfkkx1KPiZ4FPSptkzBK0peyREfEC0GdpzsjgIoFhtpOmAkHKQ/l5SbMUpFu64W4pjFg4qjMO4r2KhJGx/NpG1gAKFE75xpLlT/I3FVtoSQ/AjeB+tmC15zyItyHFEZxMxxs+awCne9R59nrcD0Jnxull5GDKGDCU8imz71dA4x18d+p9NQdv9AjJPmh0lId/lT7VZiSvTf5tu2Qr5ffydogLfBwSFHmnn8AUvMJxo5uJZr2GGry+VdYpF18R5HjGueCB8p8DfTXn4WdcharjnepEJudalrEFVY9K3YbH5FatGLbQZrOnuvQ20R4N8lxn27ds7NY2KndLxaZWuSNTEMwhdWx+QipCLoaY2fdWKdbHoupSTZu8wDrvMan7mZsKJGnafsfgG6p9bVTCy/7EKPuywnJRFTuoxoIeUwKoe0quhYsTdF6qN0i7r/kND/Twntc+KbVsxyHKVwZ77eGINZTLHxjgrv5X1EBzs1hnl+Mw8Tv1PscZPtyV/S8p/x3xW1D/uFxtK/RaIZTqMlu6zA5a/i3He9GohGIvq5gTxlqW9S1/3+Au0zeJucU4nyhHF+3sNHjbRhnNHtmxR5Ym4kkE7q0bn5UGnuZejzEpGhTwBeJoO3pAfatFzSzr5DTKbBell+IQZvHHkkL82hNVs3r/rmdkTTyE17ms03ziZ+KtEqygvu/FxG86WZmE0dlpfEnf1V45ufB6TZUkH+fibYq7l5/DYGenunjZJNDaKs7vy7CFSbQwoEfYvlCKvrED9K/Lx9ZolA1NyoJ2vLXuXXw1omT2+hGSCRRmfNZBxZGouqAVWJEC9yJOcv/6THhReN76Bh36LGl8cATxQbm3vm+fDLuCSp2J8c7MzvGHU/NRhzodVGiJys3MaYBpLQ3iqTfYvV/VBLHBtX8Ig0Kz5r0/Zu49D5D+JU+Sbkt3rvHdUTXGA7qd+PP6XdB4j1r42tjLRHMGQGM/eo9M4rGZ4i+6oatdZX1aP2xXI9RpYKAXAno/ZXJsZDkDoN8uGhtlNn85IWx5Z68aMorZ6KHn1CCxtdT7m0GMRPJwOBt2Ub5YAV2B/wARYmqsbD2aIwAAAABJRU5ErkJggg==" />
      </defs>
    </svg>
  );
}

export function FeatureStaticDrawdownImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" fill="none" {...props}>
      <rect fill="url(#featurestaticdrawdownimage-pattern0_14031_1136)" />
      <defs>
        <pattern id="featurestaticdrawdownimage-pattern0_14031_1136" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#featurestaticdrawdownimage-image0_14031_1136" transform="scale(0.03125)" />
        </pattern>
        <image id="featurestaticdrawdownimage-image0_14031_1136" preserveAspectRatio="none" xlinkHref="data:image/png;base64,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" />
      </defs>
    </svg>
  );
}

export function FeatureTotalRewardsImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" fill="none" {...props}>
      <rect fill="url(#featuretotalrewardsimage-pattern0_14031_1131)" />
      <defs>
        <pattern id="featuretotalrewardsimage-pattern0_14031_1131" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#featuretotalrewardsimage-image0_14031_1131" transform="scale(0.03125)" />
        </pattern>
        <image id="featuretotalrewardsimage-image0_14031_1131" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAACshmLzAAAEcElEQVRYCe1WXYhVVRT+1vm5cy0cnQzBF/UlJhhBwamYqWRAKIQMKwaJCGIqCUIsqIdA6eKT9pRQPgxpJuloPxQ95EMQEuXYWEZakE0wM2EoKpTZ5DQz9+6+fe5Z+5wz5xzn9mwL7l17r7W+tdf+9trnHOBmFykloMtUsAhr6e+Ghz9QxykM4xwgphTTZ1ZiFisL/YYZQnyH4/JX2l9cQK95gIseYWBHOpjjEf768aX8mrUbD/fhA9oeydrnzAymIXiW+IPqyRdwr3mZQa9pQE4b/Enbg/hKTjrfOvMEGnjXzW88mCIXt2FYrtswLxO7zvRy8d0Z29yJoJ0xR9BjFjhXAz1uPP+gylW7NCwpoM9UuYshOvKsaHSiVzBJwpJgSeJqYeSTgViSAmZwvwiW84eWfh6e1CRsy7aWMHFu4qqKDXRQCXGrTWLY45Gmw1JROjdon47BYUju5otP+Zk4UKwrIGzDmERp4qwpZe+dLSYttI1rkkqA8qtJUA5vIIp1BUz24GzH15hhfJheqHRscGoydoYB+/o/CFm160TiCkBNGuHDZpDn+bxWnNYKiI7FTgxeVxsZuKYUqH+u1lhrbwgfbLEkBVgH8Eqbj83sgdujxRnteoAG1yPAofMfybAmYf/81Mj6m7SX4EODM5djcHILaLjyiVxjL2wkpb8wKUIf4O6aWuchPvQWYKsubrVUsZ9xEy6emFJ8gDfGPxbHgGUkJ139pjIdYJsnWE8Gehh0mRs8zU488PNh+TQHoKFzwCxkZ60ljW1k4x6y1UnzElIxbgQXmaNO+8nRIfmsCH/z2jJH0Fczwd/nUSPV9tnu20ZUsYHxfIw3ZefIWzKmvrS+6xmzmfhNPIK7CVjM8QiP5fPJq9jz4/vu+jtIpoDe58w+LjLgup3ezC2Ii6B/4p86Vn87KFc1E7FLedYHuOiGEvwo3x9PDe+VE4qx2t0CmyDwMWA7OaC1UNMX21fcUsHj6US+j6Ohhw2FuGa+OwLBMbtOGueeA9UQa2w5uuOI7xQDBfM7NdH6beZp4vpI93z4dm5ykLhNiuWSTeHdXxztnCVZHcSa9sI57YsU63t4bL74lH9jf42fe7E4BsSH59uOsJ3WmnZJWMxqy1yLOG9qEqsYfZo/uAJ4dg3bPK0KQ9kRTeH5uw8Mtd1IE+viXQEVm44e7QG3IQ6irm66E7+JuIrWYfE/MKzb1t8KngdwJgLyzxXgVTCV/h6IkmkUdcFc38ZgY33PkG5btEpBvFZ84b2aXNI4VwAP9JIlNdo50W4nyoDVRDl/Axc0iR/yQ7aBR+nvcP40TvM1AS8qzmp3C34DvuFZ/m7vMbs6uu85TZ/zB3AvlcM7ZJSv8YeIv+j8c/LwFtSZ74VDr8rRwgKO12SWVG5lkhl79ahRphk39M52+SKd6O3tcqI+i04u8iZxV1L465wf45t11cEdsieNsWPLakYGdpuFDF7DpxZLyMuMYGzfSzKR92QtW3aZ5fZIlk3hbI1fW1nv/7OEgX8BF2hvaR2PjsIAAAAASUVORK5CYII=" />
      </defs>
    </svg>
  );
}

export function FeatureBestConditionsImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" fill="none" {...props}>
      <rect fill="url(#featurebestconditionsimage-pattern0_14031_1126)" />
      <defs>
        <pattern id="featurebestconditionsimage-pattern0_14031_1126" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#featurebestconditionsimage-image0_14031_1126" transform="scale(0.03125)" />
        </pattern>
        <image id="featurebestconditionsimage-image0_14031_1126" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAACshmLzAAADqUlEQVRYCe1XW4hNURj+1t7nnAkZ1/CiiKQYkTClkes8uEQ0ePHqDcmIMjQlHkauSXnTeKMGDcllELkVnsgLklwHk8almcbs3/evmb1nnzN7n7N3Hvmbff61/tv61r///a81wL9OJlkCxME8TIGHEYnsHXzFbTwFjJSyLw6gSmYzwC4IFpEPKhWsQN/OeQtB78E9QzDRFA9gvozBb7yk28Bo18TSb+jCZDw0n6I8nCihlf3GLPK/XVxDDUUO023MiJ9MhKxHJHgMB91Mv5tnI7hKeQPl3XlyQzvBDsqW5MmBDgJ4VCALpvEA7pr3qJITxmBTYM0B5xe9O6YlLAvGVVLBd5oHgPMDXov5GtgUDOJrQA3nyuAc0dNokpazGougiyAecmgz4FHhWAUzYDCH+iz1TIYF+6TTw1zcMh2cRpK6FqXB1TKZizymYWw9+OAKArV5QMWva8xkESoJQH2HLZXl3NkFGscXbf4incbBwrZL5l6+uP8sEQB1G7VCNpA1qoO/4zBXGyXVc+dLPzeby1ZQ4ifpjtDabE6XZXAow7LN8bE828ezKuc866I+6eKKLXEG7EbqxRn/DE0cr+ypSCvt+WEk/p1/dQarOdLkJKLEGbDR6o3HSlybzeI2d9qz476dXx8gWJdmcY2ZLgO9e5q5UQZ2drDPCyp7Izz44WDB61Pxn1uvaz+WLgMh9yADmgk+40K6NMPUAKbUSM7xcJlFV5nhwlp8Lsc/s2hWXZrF1TYVgJoacYeMwBnWwDyXi+uXoFxBEMxi1alNGhCpAHwcjdNcaGWGXvoK+nHqWkfjVBoAiYtw4WY5woLbwo6oB1LQjWLmB28cNbVJgCQCUL1V6rj43sgWGAIT1lNce+WwOVgKREkAy2plmfAIDge3n164D0eAYGbEcbDoUoO5WQxEUQCrtssEz8UTBij3g9Chi2sHx7EvJ9cLyRyCY0PuJcEX1sy0pv3mgy8q5KzfeHLKcJyfXHlwvtOUB03tuX3mWJTXmjrZIh6OhOxH8ihvoK0eZJEUm4H1u2WGZ+zurWOQZV7JuECDva6FQ3pwCS64kvn2NBHpxtiz+8y7sLk/js0Am8skl1H8KrdcowHVBFCdJ1c7PtoAbGnk+xnJYCJVKQGU4T6v5e2MVW6D+sFTcprr/wcv+ERSbCNq3GneuDksYBE1s+n88DteCv6dHbIpZ1DVWBedfkXEDZamet4D3g7CVL6v4aWt7etoPbkNz9mxNHn/qWgG/gD5iA21+gEc9gAAAABJRU5ErkJggg==" />
      </defs>
    </svg>
  );
}

export function ProptradeTradingViewIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" {...props}>
      <rect rx="20" fill="#2250EF" fillOpacity="0.2" />
      <path d="M24.9497 15.0503V23.5355M24.9497 15.0503H16.4645M24.9497 15.0503L15.0502 24.9498" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ButtonChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" fill="none" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M0.21967 9.78033C0.512563 10.0732 0.987437 10.0732 1.28033 9.78033L8.5 2.56066V8.25C8.5 8.66421 8.83579 9 9.25 9C9.66421 9 10 8.66421 10 8.25V0.75C10 0.335787 9.66421 0 9.25 0H1.75C1.33579 0 1 0.335787 1 0.75C1 1.16421 1.33579 1.5 1.75 1.5H7.43934L0.21967 8.71967C-0.0732233 9.01256 -0.0732233 9.48744 0.21967 9.78033Z" fill="white" />
    </svg>
  );
}

export function FadeGradientBadgeImageIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24" fill="none" {...props}>
      <rect fill="url(#fadegradientbadgeimage-pattern0_14031_1161)" />
      <defs>
        <pattern id="fadegradientbadgeimage-pattern0_14031_1161" patternContentUnits="objectBoundingBox">
          <use xlinkHref="#fadegradientbadgeimage-image0_14031_1161" transform="scale(0.0416667)" />
        </pattern>
        <image id="fadegradientbadgeimage-image0_14031_1161" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAGKADAAQAAAABAAAAGAAAAADiNXWtAAAB7ElEQVRIDeVUv0scQRT+Zm/3Dgs5BBNioSBaamHlIeeRVAbsggER/AMEKysFxR+FiOBVQbFMlYMjbeAKIRxpQgorS4mNjRKENMqR3POb42Yd55a9EbtkYHnvzbz3fe/HzAL/0RKFohzwu0JJBn0LD3wdMY0N+q7wewHBjG+cH0FR3hJ02wJ9aempaneCKRkhQuURiqDnkZ1ihClnwGsJcwGqCsiLAIpKW0Z3qYEPh6kEvVnsBAoTxI4XOciEzLMJ+mflTRBgzcncVJCJGbsorYRcn6FZ6ZMczrg/oM90BbYj7dN8BoWzqmro87Rlx8V+o/NSZeZzVs9N5mlSmMXxeUUtxUBUOmYwtiiLzHDOdvLUdbId76ODIBuh3OqH6cvTZNlNJomgzqa/4o+hwJRa78QM2gQn2Uyq9n0Ah8bHyMQZmEMjS8syLE18IsiknriZjamU9mWzifFvR+rGxBjZ/SXTs/5B/Ywi/IhYL1uIsC0teyEJXJN0tMgwuzKbQaPVMD2T9tKVNAW7tQNVN3uu9Cdg5u68CXb6uwebLqhtexOEETh3rgeWm78R3n3dUn9sQFf3JsiGuI0HrGkU3n/eVBcuoGt7E3Cg17oCfUX5A1z9uK5OXLAk2+sW6UAO+QtJfuUi7BF8Pwns39y7B8eniwoYpTQgAAAAAElFTkSuQmCC" />
      </defs>
    </svg>
  );
}

export function CopyDuplicateIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 17" fill="none" {...props}>
      <path d="M4.1665 6.38949C4.1665 5.80005 4.40066 5.23475 4.81746 4.81795C5.23426 4.40115 5.79956 4.16699 6.389 4.16699H13.6107C13.9025 4.16699 14.1915 4.22448 14.4612 4.33617C14.7308 4.44786 14.9758 4.61157 15.1822 4.81795C15.3886 5.02433 15.5523 5.26933 15.664 5.53898C15.7757 5.80862 15.8332 6.09763 15.8332 6.38949V13.6112C15.8332 13.903 15.7757 14.192 15.664 14.4617C15.5523 14.7313 15.3886 14.9763 15.1822 15.1827C14.9758 15.3891 14.7308 15.5528 14.4612 15.6645C14.1915 15.7762 13.9025 15.8337 13.6107 15.8337H6.389C6.09714 15.8337 5.80814 15.7762 5.53849 15.6645C5.26884 15.5528 5.02384 15.3891 4.81746 15.1827C4.61108 14.9763 4.44737 14.7313 4.33568 14.4617C4.22399 14.192 4.1665 13.903 4.1665 13.6112V6.38949Z" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1.67659 12.281C1.42075 12.1356 1.20796 11.9251 1.05984 11.6709C0.911711 11.4167 0.833535 11.1277 0.833252 10.8335V2.50016C0.833252 1.5835 1.58325 0.833496 2.49992 0.833496H10.8333C11.4583 0.833496 11.7983 1.15433 12.0833 1.66683" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FundingPathCheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...props}>
      <rect rx="12" fill="#2151F2" />
      <path fillRule="evenodd" clipRule="evenodd" d="M17.7363 8.27726C17.9052 8.45463 18 8.69518 18 8.94599C18 9.19681 17.9052 9.43735 17.7363 9.61473L10.9869 16.7044C10.8977 16.7981 10.7918 16.8725 10.6752 16.9232C10.5587 16.9739 10.4338 17 10.3076 17C10.1814 17 10.0565 16.9739 9.93998 16.9232C9.82343 16.8725 9.71753 16.7981 9.62833 16.7044L6.27491 13.1826C6.1889 13.0953 6.1203 12.991 6.07311 12.8756C6.02591 12.7602 6.00107 12.636 6.00003 12.5104C5.99899 12.3849 6.02178 12.2603 6.06706 12.1441C6.11233 12.0278 6.1792 11.9222 6.26375 11.8334C6.3483 11.7446 6.44884 11.6743 6.55951 11.6268C6.67017 11.5792 6.78875 11.5553 6.90831 11.5564C7.02788 11.5575 7.14604 11.5836 7.25591 11.6331C7.36577 11.6827 7.46513 11.7548 7.5482 11.8451L10.3073 14.7433L16.4625 8.27726C16.5461 8.18936 16.6454 8.11963 16.7547 8.07206C16.864 8.02449 16.9811 8 17.0994 8C17.2177 8 17.3348 8.02449 17.4441 8.07206C17.5534 8.11963 17.6527 8.18936 17.7363 8.27726Z" fill="white" />
    </svg>
  );
}

export function FaqNoConsistencyRulesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqnoconsistencyrules-mask0_40001547_7577" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqnoconsistencyrules-mask0_40001547_7577)">
        <path d="M13 14.6663H20.5V12.9997C20.5 12.3052 20.257 11.715 19.7709 11.2288C19.2848 10.7427 18.6945 10.4997 18 10.4997C17.3056 10.4997 16.7153 10.7427 16.2292 11.2288C15.7431 11.715 15.5 12.3052 15.5 12.9997H13.8334C13.8334 11.8469 14.2396 10.8643 15.0521 10.0518C15.8646 9.23926 16.8473 8.83301 18 8.83301C19.1528 8.83301 20.1355 9.23926 20.948 10.0518C21.7605 10.8643 22.1667 11.8469 22.1667 12.9997V14.6663H23C23.4584 14.6663 23.8507 14.8295 24.1771 15.1559C24.5035 15.4823 24.6667 15.8747 24.6667 16.333V24.6663C24.6667 25.1247 24.5035 25.517 24.1771 25.8434C23.8507 26.1698 23.4584 26.333 23 26.333H13C12.5417 26.333 12.1493 26.1698 11.823 25.8434C11.4966 25.517 11.3334 25.1247 11.3334 24.6663V16.333C11.3334 15.8747 11.4966 15.4823 11.823 15.1559C12.1493 14.8295 12.5417 14.6663 13 14.6663ZM19.1771 21.6768C19.5035 21.3504 19.6667 20.958 19.6667 20.4997C19.6667 20.0413 19.5035 19.649 19.1771 19.3226C18.8507 18.9962 18.4584 18.833 18 18.833C17.5417 18.833 17.1493 18.9962 16.823 19.3226C16.4966 19.649 16.3334 20.0413 16.3334 20.4997C16.3334 20.958 16.4966 21.3504 16.823 21.6768C17.1493 22.0031 17.5417 22.1663 18 22.1663C18.4584 22.1663 18.8507 22.0031 19.1771 21.6768Z" fill="url(#faqnoconsistencyrules-paint0_linear_40001547_7577)" />
      </g>
      <defs>
        <linearGradient id="faqnoconsistencyrules-paint0_linear_40001547_7577" x1="18" y1="8.83301" x2="18" y2="26.333" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqRewardSplitIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqrewardsplit-mask0_40001547_7582" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqrewardsplit-mask0_40001547_7582)">
        <path d="M11.8125 13.8337L10.0416 12.0628L11.2291 10.8962L13 12.667L11.8125 13.8337ZM17.1666 12.167V9.66699H18.8333V12.167H17.1666ZM24.1458 13.8337L22.9583 12.6462L24.7291 10.8753L25.9166 12.0628L24.1458 13.8337ZM18 26.3337L11.2708 19.667H24.7291L18 26.3337ZM14.6666 13.8337H21.3333L24.75 18.0003H11.25L14.6666 13.8337Z" fill="url(#faqrewardsplit-paint0_linear_40001547_7582)" />
      </g>
      <defs>
        <linearGradient id="faqrewardsplit-paint0_linear_40001547_7582" x1="17.9791" y1="9.66699" x2="17.9791" y2="26.3337" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqUnlimitedTradingDaysIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqunlimitedtradingdays-mask0_40001547_7594" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqunlimitedtradingdays-mask0_40001547_7594)">
        <path d="M12.5833 22.5837C11.3056 22.5837 10.2222 22.1392 9.33333 21.2503C8.44444 20.3614 8 19.2781 8 18.0003C8 16.7225 8.44444 15.6392 9.33333 14.7503C10.2222 13.8614 11.3056 13.417 12.5833 13.417C13.0972 13.417 13.5903 13.5073 14.0625 13.6878C14.5347 13.8684 14.9583 14.1253 15.3333 14.4587L16.75 15.7503L15.5 16.8753L14.2083 15.7087C13.9861 15.5142 13.7361 15.3614 13.4583 15.2503C13.1806 15.1392 12.8889 15.0837 12.5833 15.0837C11.7778 15.0837 11.0903 15.3684 10.5208 15.9378C9.95139 16.5073 9.66667 17.1948 9.66667 18.0003C9.66667 18.8059 9.95139 19.4934 10.5208 20.0628C11.0903 20.6323 11.7778 20.917 12.5833 20.917C12.8889 20.917 13.1806 20.8614 13.4583 20.7503C13.7361 20.6392 13.9861 20.4864 14.2083 20.292L20.6667 14.4587C21.0417 14.1253 21.4653 13.8684 21.9375 13.6878C22.4097 13.5073 22.9028 13.417 23.4167 13.417C24.6944 13.417 25.7778 13.8614 26.6667 14.7503C27.5556 15.6392 28 16.7225 28 18.0003C28 19.2781 27.5556 20.3614 26.6667 21.2503C25.7778 22.1392 24.6944 22.5837 23.4167 22.5837C22.9028 22.5837 22.4097 22.4934 21.9375 22.3128C21.4653 22.1323 21.0417 21.8753 20.6667 21.542L19.25 20.2503L20.5 19.1253L21.7917 20.292C22.0139 20.4864 22.2639 20.6392 22.5417 20.7503C22.8194 20.8614 23.1111 20.917 23.4167 20.917C24.2222 20.917 24.9097 20.6323 25.4792 20.0628C26.0486 19.4934 26.3333 18.8059 26.3333 18.0003C26.3333 17.1948 26.0486 16.5073 25.4792 15.9378C24.9097 15.3684 24.2222 15.0837 23.4167 15.0837C23.1111 15.0837 22.8194 15.1392 22.5417 15.2503C22.2639 15.3614 22.0139 15.5142 21.7917 15.7087L15.3333 21.542C14.9583 21.8753 14.5347 22.1323 14.0625 22.3128C13.5903 22.4934 13.0972 22.5837 12.5833 22.5837Z" fill="url(#faqunlimitedtradingdays-paint0_linear_40001547_7594)" />
      </g>
      <defs>
        <linearGradient id="faqunlimitedtradingdays-paint0_linear_40001547_7594" x1="18" y1="13.417" x2="18" y2="22.5837" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqTrustedSince2021Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqtrustedsince2021-mask0_40001558_1245" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqtrustedsince2021-mask0_40001558_1245)">
        <path d="M15.1667 26.75L13.5834 24.0833L10.5834 23.4167L10.875 20.3333L8.83337 18L10.875 15.6667L10.5834 12.5833L13.5834 11.9167L15.1667 9.25L18 10.4583L20.8334 9.25L22.4167 11.9167L25.4167 12.5833L25.125 15.6667L27.1667 18L25.125 20.3333L25.4167 23.4167L22.4167 24.0833L20.8334 26.75L18 25.5417L15.1667 26.75ZM17.125 20.9583L21.8334 16.25L20.6667 15.0417L17.125 18.5833L15.3334 16.8333L14.1667 18L17.125 20.9583Z" fill="url(#faqtrustedsince2021-paint0_linear_40001558_1245)" />
      </g>
      <defs>
        <linearGradient id="faqtrustedsince2021-paint0_linear_40001558_1245" x1="18" y1="9.25" x2="18" y2="26.75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqUpTo6mFundingIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqupto6mfunding-mask0_40001547_7607" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqupto6mfunding-mask0_40001547_7607)">
        <path d="M18 21.3333C17.5417 21.3333 17.1493 21.1701 16.8229 20.8438C16.4965 20.5174 16.3333 20.125 16.3333 19.6667C16.3333 19.2083 16.4965 18.816 16.8229 18.4896C17.1493 18.1632 17.5417 18 18 18C18.4583 18 18.8507 18.1632 19.1771 18.4896C19.5035 18.816 19.6667 19.2083 19.6667 19.6667C19.6667 20.125 19.5035 20.5174 19.1771 20.8438C18.8507 21.1701 18.4583 21.3333 18 21.3333ZM14.1458 13.8333H21.8542L23.5208 10.5H12.4792L14.1458 13.8333ZM15 25.5H21C22.25 25.5 23.3125 25.066 24.1875 24.1979C25.0625 23.3299 25.5 22.2639 25.5 21C25.5 20.4722 25.4097 19.9583 25.2292 19.4583C25.0486 18.9583 24.7917 18.5069 24.4583 18.1042L22.2917 15.5H13.7083L11.5417 18.1042C11.2083 18.5069 10.9514 18.9583 10.7708 19.4583C10.5903 19.9583 10.5 20.4722 10.5 21C10.5 22.2639 10.934 23.3299 11.8021 24.1979C12.6701 25.066 13.7361 25.5 15 25.5Z" fill="url(#faqupto6mfunding-paint0_linear_40001547_7607)" />
      </g>
      <defs>
        <linearGradient id="faqupto6mfunding-paint0_linear_40001547_7607" x1="18" y1="10.5" x2="18" y2="25.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Faq24hRewardOnDemandIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faq24hrewardondemand-mask0_40001547_7613" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faq24hrewardondemand-mask0_40001547_7613)">
        <path d="M10.6562 22.8441C9.44095 21.6288 8.83331 20.1531 8.83331 18.417C8.83331 16.6809 9.44095 15.2052 10.6562 13.9899C11.8715 12.7746 13.3472 12.167 15.0833 12.167C15.8055 12.167 16.4861 12.2816 17.125 12.5107C17.7639 12.7399 18.3472 13.0559 18.875 13.4587L19.75 12.5837L20.9166 13.7503L20.0416 14.6253C20.4444 15.1531 20.7604 15.7399 20.9896 16.3857C21.2187 17.0316 21.3333 17.7087 21.3333 18.417C21.3333 20.1531 20.7257 21.6288 19.5104 22.8441C18.2951 24.0594 16.8194 24.667 15.0833 24.667C13.3472 24.667 11.8715 24.0594 10.6562 22.8441ZM24.25 24.667L21.3333 21.7503L22.5 20.5837L23.4166 21.5003V11.3337H25.0833V21.4795L25.9791 20.5837L27.1666 21.7503L24.25 24.667ZM13 11.3337V9.66699H17.1666V11.3337H13ZM14.25 19.2503H15.9166V15.0837H14.25V19.2503Z" fill="url(#faq24hrewardondemand-paint0_linear_40001547_7613)" />
      </g>
      <defs>
        <linearGradient id="faq24hrewardondemand-paint0_linear_40001547_7613" x1="18" y1="9.66699" x2="18" y2="24.667" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqNewsEaAllowedIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqnewseaallowed-mask0_40001547_7601" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqnewseaallowed-mask0_40001547_7601)">
        <path d="M11.3334 25.5C10.875 25.5 10.4827 25.3368 10.1563 25.0104C9.82988 24.684 9.66669 24.2917 9.66669 23.8333V10.5L11.0625 11.8958L12.4375 10.5L13.8334 11.8958L15.2292 10.5L16.6042 11.8958L18 10.5L19.3959 11.8958L20.7709 10.5L22.1667 11.8958L23.5625 10.5L24.9375 11.8958L26.3334 10.5V23.8333C26.3334 24.2917 26.1702 24.684 25.8438 25.0104C25.5174 25.3368 25.125 25.5 24.6667 25.5H11.3334ZM11.3334 23.8333H17.1667V18.8333H11.3334V23.8333ZM18.8334 23.8333H24.6667V22.1667H18.8334V23.8333ZM18.8334 20.5H24.6667V18.8333H18.8334V20.5ZM11.3334 17.1667H24.6667V14.6667H11.3334V17.1667Z" fill="url(#faqnewseaallowed-paint0_linear_40001547_7601)" />
      </g>
      <defs>
        <linearGradient id="faqnewseaallowed-paint0_linear_40001547_7601" x1="18" y1="10.5" x2="18" y2="25.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FaqOneFreeResetIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="faqonefreereset-mask0_40001547_7619" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#faqonefreereset-mask0_40001547_7619)">
        <path d="M15.5 20.5003H17.1667V15.5003H15.5V20.5003ZM18.8334 20.5003H20.5V15.5003H18.8334V20.5003ZM14.75 25.6774C13.7361 25.2399 12.8542 24.6462 12.1042 23.8962C11.3542 23.1462 10.7604 22.2642 10.3229 21.2503C9.88544 20.2364 9.66669 19.1531 9.66669 18.0003C9.66669 17.4031 9.72919 16.8163 9.85419 16.2399C9.97919 15.6635 10.1597 15.1045 10.3959 14.5628L11.6875 15.8545C11.5764 16.2156 11.4896 16.5732 11.4271 16.9274C11.3646 17.2816 11.3334 17.6392 11.3334 18.0003C11.3334 19.8614 11.9792 21.4378 13.2709 22.7295C14.5625 24.0212 16.1389 24.667 18 24.667C19.8611 24.667 21.4375 24.0212 22.7292 22.7295C24.0209 21.4378 24.6667 19.8614 24.6667 18.0003C24.6667 16.1392 24.0209 14.5628 22.7292 13.2712C21.4375 11.9795 19.8611 11.3337 18 11.3337C17.625 11.3337 17.2604 11.3649 16.9063 11.4274C16.5521 11.4899 16.2014 11.5767 15.8542 11.6878L14.5834 10.417C15.1389 10.167 15.6945 9.97949 16.25 9.85449C16.8056 9.72949 17.3889 9.66699 18 9.66699C19.1528 9.66699 20.2361 9.88574 21.25 10.3232C22.2639 10.7607 23.1459 11.3545 23.8959 12.1045C24.6459 12.8545 25.2396 13.7364 25.6771 14.7503C26.1146 15.7642 26.3334 16.8475 26.3334 18.0003C26.3334 19.1531 26.1146 20.2364 25.6771 21.2503C25.2396 22.2642 24.6459 23.1462 23.8959 23.8962C23.1459 24.6462 22.2639 25.2399 21.25 25.6774C20.2361 26.1149 19.1528 26.3337 18 26.3337C16.8472 26.3337 15.7639 26.1149 14.75 25.6774ZM11.6979 13.4691C11.4549 13.226 11.3334 12.9309 11.3334 12.5837C11.3334 12.2364 11.4549 11.9413 11.6979 11.6982C11.941 11.4552 12.2361 11.3337 12.5834 11.3337C12.9306 11.3337 13.2257 11.4552 13.4688 11.6982C13.7118 11.9413 13.8334 12.2364 13.8334 12.5837C13.8334 12.9309 13.7118 13.226 13.4688 13.4691C13.2257 13.7121 12.9306 13.8337 12.5834 13.8337C12.2361 13.8337 11.941 13.7121 11.6979 13.4691ZM14.4584 14.4587C15.4306 13.4864 16.6111 13.0003 18 13.0003C19.3889 13.0003 20.5695 13.4864 21.5417 14.4587C22.5139 15.4309 23 16.6114 23 18.0003C23 19.3892 22.5139 20.5698 21.5417 21.542C20.5695 22.5142 19.3889 23.0003 18 23.0003C16.6111 23.0003 15.4306 22.5142 14.4584 21.542C13.4861 20.5698 13 19.3892 13 18.0003C13 16.6114 13.4861 15.4309 14.4584 14.4587Z" fill="url(#faqonefreereset-paint0_linear_40001547_7619)" />
      </g>
      <defs>
        <linearGradient id="faqonefreereset-paint0_linear_40001547_7619" x1="18" y1="9.66699" x2="18" y2="26.3337" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselOneFreeResetIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouselonefreereset-mask0_40001547_7619_carousel_08" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouselonefreereset-mask0_40001547_7619_carousel_08)">
        <path d="M15.5 20.5003H17.1667V15.5003H15.5V20.5003ZM18.8334 20.5003H20.5V15.5003H18.8334V20.5003ZM14.75 25.6774C13.7361 25.2399 12.8542 24.6462 12.1042 23.8962C11.3542 23.1462 10.7604 22.2642 10.3229 21.2503C9.88544 20.2364 9.66669 19.1531 9.66669 18.0003C9.66669 17.4031 9.72919 16.8163 9.85419 16.2399C9.97919 15.6635 10.1597 15.1045 10.3959 14.5628L11.6875 15.8545C11.5764 16.2156 11.4896 16.5732 11.4271 16.9274C11.3646 17.2816 11.3334 17.6392 11.3334 18.0003C11.3334 19.8614 11.9792 21.4378 13.2709 22.7295C14.5625 24.0212 16.1389 24.667 18 24.667C19.8611 24.667 21.4375 24.0212 22.7292 22.7295C24.0209 21.4378 24.6667 19.8614 24.6667 18.0003C24.6667 16.1392 24.0209 14.5628 22.7292 13.2712C21.4375 11.9795 19.8611 11.3337 18 11.3337C17.625 11.3337 17.2604 11.3649 16.9063 11.4274C16.5521 11.4899 16.2014 11.5767 15.8542 11.6878L14.5834 10.417C15.1389 10.167 15.6945 9.97949 16.25 9.85449C16.8056 9.72949 17.3889 9.66699 18 9.66699C19.1528 9.66699 20.2361 9.88574 21.25 10.3232C22.2639 10.7607 23.1459 11.3545 23.8959 12.1045C24.6459 12.8545 25.2396 13.7364 25.6771 14.7503C26.1146 15.7642 26.3334 16.8475 26.3334 18.0003C26.3334 19.1531 26.1146 20.2364 25.6771 21.2503C25.2396 22.2642 24.6459 23.1462 23.8959 23.8962C23.1459 24.6462 22.2639 25.2399 21.25 25.6774C20.2361 26.1149 19.1528 26.3337 18 26.3337C16.8472 26.3337 15.7639 26.1149 14.75 25.6774ZM11.6979 13.4691C11.4549 13.226 11.3334 12.9309 11.3334 12.5837C11.3334 12.2364 11.4549 11.9413 11.6979 11.6982C11.941 11.4552 12.2361 11.3337 12.5834 11.3337C12.9306 11.3337 13.2257 11.4552 13.4688 11.6982C13.7118 11.9413 13.8334 12.2364 13.8334 12.5837C13.8334 12.9309 13.7118 13.226 13.4688 13.4691C13.2257 13.7121 12.9306 13.8337 12.5834 13.8337C12.2361 13.8337 11.941 13.7121 11.6979 13.4691ZM14.4584 14.4587C15.4306 13.4864 16.6111 13.0003 18 13.0003C19.3889 13.0003 20.5695 13.4864 21.5417 14.4587C22.5139 15.4309 23 16.6114 23 18.0003C23 19.3892 22.5139 20.5698 21.5417 21.542C20.5695 22.5142 19.3889 23.0003 18 23.0003C16.6111 23.0003 15.4306 22.5142 14.4584 21.542C13.4861 20.5698 13 19.3892 13 18.0003C13 16.6114 13.4861 15.4309 14.4584 14.4587Z" fill="url(#carouselonefreereset-paint0_linear_40001547_7619_carousel_08)" />
      </g>
      <defs>
        <linearGradient id="carouselonefreereset-paint0_linear_40001547_7619_carousel_08" x1="18" y1="9.66699" x2="18" y2="26.3337" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselNoConsistencyRulesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouselnoconsistencyrules-mask0_40001547_7577_carousel_01" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouselnoconsistencyrules-mask0_40001547_7577_carousel_01)">
        <path d="M13 14.6663H20.5V12.9997C20.5 12.3052 20.257 11.715 19.7709 11.2288C19.2848 10.7427 18.6945 10.4997 18 10.4997C17.3056 10.4997 16.7153 10.7427 16.2292 11.2288C15.7431 11.715 15.5 12.3052 15.5 12.9997H13.8334C13.8334 11.8469 14.2396 10.8643 15.0521 10.0518C15.8646 9.23926 16.8473 8.83301 18 8.83301C19.1528 8.83301 20.1355 9.23926 20.948 10.0518C21.7605 10.8643 22.1667 11.8469 22.1667 12.9997V14.6663H23C23.4584 14.6663 23.8507 14.8295 24.1771 15.1559C24.5035 15.4823 24.6667 15.8747 24.6667 16.333V24.6663C24.6667 25.1247 24.5035 25.517 24.1771 25.8434C23.8507 26.1698 23.4584 26.333 23 26.333H13C12.5417 26.333 12.1493 26.1698 11.823 25.8434C11.4966 25.517 11.3334 25.1247 11.3334 24.6663V16.333C11.3334 15.8747 11.4966 15.4823 11.823 15.1559C12.1493 14.8295 12.5417 14.6663 13 14.6663ZM19.1771 21.6768C19.5035 21.3504 19.6667 20.958 19.6667 20.4997C19.6667 20.0413 19.5035 19.649 19.1771 19.3226C18.8507 18.9962 18.4584 18.833 18 18.833C17.5417 18.833 17.1493 18.9962 16.823 19.3226C16.4966 19.649 16.3334 20.0413 16.3334 20.4997C16.3334 20.958 16.4966 21.3504 16.823 21.6768C17.1493 22.0031 17.5417 22.1663 18 22.1663C18.4584 22.1663 18.8507 22.0031 19.1771 21.6768Z" fill="url(#carouselnoconsistencyrules-paint0_linear_40001547_7577_carousel_01)" />
      </g>
      <defs>
        <linearGradient id="carouselnoconsistencyrules-paint0_linear_40001547_7577_carousel_01" x1="18" y1="8.83301" x2="18" y2="26.333" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselRewardSplitIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouselrewardsplit-mask0_40001547_7582_carousel_02" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouselrewardsplit-mask0_40001547_7582_carousel_02)">
        <path d="M11.8125 13.8337L10.0416 12.0628L11.2291 10.8962L13 12.667L11.8125 13.8337ZM17.1666 12.167V9.66699H18.8333V12.167H17.1666ZM24.1458 13.8337L22.9583 12.6462L24.7291 10.8753L25.9166 12.0628L24.1458 13.8337ZM18 26.3337L11.2708 19.667H24.7291L18 26.3337ZM14.6666 13.8337H21.3333L24.75 18.0003H11.25L14.6666 13.8337Z" fill="url(#carouselrewardsplit-paint0_linear_40001547_7582_carousel_02)" />
      </g>
      <defs>
        <linearGradient id="carouselrewardsplit-paint0_linear_40001547_7582_carousel_02" x1="17.9791" y1="9.66699" x2="17.9791" y2="26.3337" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselUnlimitedTradingDaysIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouselunlimitedtradingdays-mask0_40001547_7594_carousel_03" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouselunlimitedtradingdays-mask0_40001547_7594_carousel_03)">
        <path d="M12.5833 22.5837C11.3056 22.5837 10.2222 22.1392 9.33333 21.2503C8.44444 20.3614 8 19.2781 8 18.0003C8 16.7225 8.44444 15.6392 9.33333 14.7503C10.2222 13.8614 11.3056 13.417 12.5833 13.417C13.0972 13.417 13.5903 13.5073 14.0625 13.6878C14.5347 13.8684 14.9583 14.1253 15.3333 14.4587L16.75 15.7503L15.5 16.8753L14.2083 15.7087C13.9861 15.5142 13.7361 15.3614 13.4583 15.2503C13.1806 15.1392 12.8889 15.0837 12.5833 15.0837C11.7778 15.0837 11.0903 15.3684 10.5208 15.9378C9.95139 16.5073 9.66667 17.1948 9.66667 18.0003C9.66667 18.8059 9.95139 19.4934 10.5208 20.0628C11.0903 20.6323 11.7778 20.917 12.5833 20.917C12.8889 20.917 13.1806 20.8614 13.4583 20.7503C13.7361 20.6392 13.9861 20.4864 14.2083 20.292L20.6667 14.4587C21.0417 14.1253 21.4653 13.8684 21.9375 13.6878C22.4097 13.5073 22.9028 13.417 23.4167 13.417C24.6944 13.417 25.7778 13.8614 26.6667 14.7503C27.5556 15.6392 28 16.7225 28 18.0003C28 19.2781 27.5556 20.3614 26.6667 21.2503C25.7778 22.1392 24.6944 22.5837 23.4167 22.5837C22.9028 22.5837 22.4097 22.4934 21.9375 22.3128C21.4653 22.1323 21.0417 21.8753 20.6667 21.542L19.25 20.2503L20.5 19.1253L21.7917 20.292C22.0139 20.4864 22.2639 20.6392 22.5417 20.7503C22.8194 20.8614 23.1111 20.917 23.4167 20.917C24.2222 20.917 24.9097 20.6323 25.4792 20.0628C26.0486 19.4934 26.3333 18.8059 26.3333 18.0003C26.3333 17.1948 26.0486 16.5073 25.4792 15.9378C24.9097 15.3684 24.2222 15.0837 23.4167 15.0837C23.1111 15.0837 22.8194 15.1392 22.5417 15.2503C22.2639 15.3614 22.0139 15.5142 21.7917 15.7087L15.3333 21.542C14.9583 21.8753 14.5347 22.1323 14.0625 22.3128C13.5903 22.4934 13.0972 22.5837 12.5833 22.5837Z" fill="url(#carouselunlimitedtradingdays-paint0_linear_40001547_7594_carousel_03)" />
      </g>
      <defs>
        <linearGradient id="carouselunlimitedtradingdays-paint0_linear_40001547_7594_carousel_03" x1="18" y1="13.417" x2="18" y2="22.5837" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselTrustedSince2021Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouseltrustedsince2021-mask0_40001558_1245_carousel_04" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouseltrustedsince2021-mask0_40001558_1245_carousel_04)">
        <path d="M15.1667 26.75L13.5834 24.0833L10.5834 23.4167L10.875 20.3333L8.83337 18L10.875 15.6667L10.5834 12.5833L13.5834 11.9167L15.1667 9.25L18 10.4583L20.8334 9.25L22.4167 11.9167L25.4167 12.5833L25.125 15.6667L27.1667 18L25.125 20.3333L25.4167 23.4167L22.4167 24.0833L20.8334 26.75L18 25.5417L15.1667 26.75ZM17.125 20.9583L21.8334 16.25L20.6667 15.0417L17.125 18.5833L15.3334 16.8333L14.1667 18L17.125 20.9583Z" fill="url(#carouseltrustedsince2021-paint0_linear_40001558_1245_carousel_04)" />
      </g>
      <defs>
        <linearGradient id="carouseltrustedsince2021-paint0_linear_40001558_1245_carousel_04" x1="18" y1="9.25" x2="18" y2="26.75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselUpTo6mFundingIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouselupto6mfunding-mask0_40001547_7607_carousel_05" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouselupto6mfunding-mask0_40001547_7607_carousel_05)">
        <path d="M18 21.3333C17.5417 21.3333 17.1493 21.1701 16.8229 20.8438C16.4965 20.5174 16.3333 20.125 16.3333 19.6667C16.3333 19.2083 16.4965 18.816 16.8229 18.4896C17.1493 18.1632 17.5417 18 18 18C18.4583 18 18.8507 18.1632 19.1771 18.4896C19.5035 18.816 19.6667 19.2083 19.6667 19.6667C19.6667 20.125 19.5035 20.5174 19.1771 20.8438C18.8507 21.1701 18.4583 21.3333 18 21.3333ZM14.1458 13.8333H21.8542L23.5208 10.5H12.4792L14.1458 13.8333ZM15 25.5H21C22.25 25.5 23.3125 25.066 24.1875 24.1979C25.0625 23.3299 25.5 22.2639 25.5 21C25.5 20.4722 25.4097 19.9583 25.2292 19.4583C25.0486 18.9583 24.7917 18.5069 24.4583 18.1042L22.2917 15.5H13.7083L11.5417 18.1042C11.2083 18.5069 10.9514 18.9583 10.7708 19.4583C10.5903 19.9583 10.5 20.4722 10.5 21C10.5 22.2639 10.934 23.3299 11.8021 24.1979C12.6701 25.066 13.7361 25.5 15 25.5Z" fill="url(#carouselupto6mfunding-paint0_linear_40001547_7607_carousel_05)" />
      </g>
      <defs>
        <linearGradient id="carouselupto6mfunding-paint0_linear_40001547_7607_carousel_05" x1="18" y1="10.5" x2="18" y2="25.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Carousel24hRewardOnDemandIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carousel24hrewardondemand-mask0_40001547_7613_carousel_06" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carousel24hrewardondemand-mask0_40001547_7613_carousel_06)">
        <path d="M10.6562 22.8441C9.44095 21.6288 8.83331 20.1531 8.83331 18.417C8.83331 16.6809 9.44095 15.2052 10.6562 13.9899C11.8715 12.7746 13.3472 12.167 15.0833 12.167C15.8055 12.167 16.4861 12.2816 17.125 12.5107C17.7639 12.7399 18.3472 13.0559 18.875 13.4587L19.75 12.5837L20.9166 13.7503L20.0416 14.6253C20.4444 15.1531 20.7604 15.7399 20.9896 16.3857C21.2187 17.0316 21.3333 17.7087 21.3333 18.417C21.3333 20.1531 20.7257 21.6288 19.5104 22.8441C18.2951 24.0594 16.8194 24.667 15.0833 24.667C13.3472 24.667 11.8715 24.0594 10.6562 22.8441ZM24.25 24.667L21.3333 21.7503L22.5 20.5837L23.4166 21.5003V11.3337H25.0833V21.4795L25.9791 20.5837L27.1666 21.7503L24.25 24.667ZM13 11.3337V9.66699H17.1666V11.3337H13ZM14.25 19.2503H15.9166V15.0837H14.25V19.2503Z" fill="url(#carousel24hrewardondemand-paint0_linear_40001547_7613_carousel_06)" />
      </g>
      <defs>
        <linearGradient id="carousel24hrewardondemand-paint0_linear_40001547_7613_carousel_06" x1="18" y1="9.66699" x2="18" y2="24.667" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CarouselNewsEaAllowedIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none" {...props}>
      <rect rx="4" fill="#2250EF" fillOpacity="0.1" />
      <mask id="carouselnewseaallowed-mask0_40001547_7601_carousel_07" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="8" y="8">
        <rect x="8" y="8" fill="#D9D9D9" />
      </mask>
      <g mask="url(#carouselnewseaallowed-mask0_40001547_7601_carousel_07)">
        <path d="M11.3334 25.5C10.875 25.5 10.4827 25.3368 10.1563 25.0104C9.82988 24.684 9.66669 24.2917 9.66669 23.8333V10.5L11.0625 11.8958L12.4375 10.5L13.8334 11.8958L15.2292 10.5L16.6042 11.8958L18 10.5L19.3959 11.8958L20.7709 10.5L22.1667 11.8958L23.5625 10.5L24.9375 11.8958L26.3334 10.5V23.8333C26.3334 24.2917 26.1702 24.684 25.8438 25.0104C25.5174 25.3368 25.125 25.5 24.6667 25.5H11.3334ZM11.3334 23.8333H17.1667V18.8333H11.3334V23.8333ZM18.8334 23.8333H24.6667V22.1667H18.8334V23.8333ZM18.8334 20.5H24.6667V18.8333H18.8334V20.5ZM11.3334 17.1667H24.6667V14.6667H11.3334V17.1667Z" fill="url(#carouselnewseaallowed-paint0_linear_40001547_7601_carousel_07)" />
      </g>
      <defs>
        <linearGradient id="carouselnewseaallowed-paint0_linear_40001547_7601_carousel_07" x1="18" y1="10.5" x2="18" y2="25.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CopyLoginIdIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M14 8H4C2.897 8 2 8.897 2 10V20C2 21.103 2.897 22 4 22H14C15.103 22 16 21.103 16 20V10C16 8.897 15.103 8 14 8Z" fill="white" />
      <path d="M20 2.44727H10C9.46957 2.44727 8.96086 2.62788 8.58579 2.94937C8.21071 3.27086 8 3.70689 8 4.16155V5.87584H16C16.5304 5.87584 17.0391 6.05645 17.4142 6.37794C17.7893 6.69943 18 7.13547 18 7.59012V14.4473H20C20.5304 14.4473 21.0391 14.2667 21.4142 13.9452C21.7893 13.6237 22 13.1876 22 12.733V4.16155C22 3.70689 21.7893 3.27086 21.4142 2.94937C21.0391 2.62788 20.5304 2.44727 20 2.44727Z" fill="white" />
    </svg>
  );
}

export function AccordionMinusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 2" fill="none" {...props}>
      <path d="M14 2H0V0H14V2Z" fill="white" />
    </svg>
  );
}

export function AccordionPlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" fill="none" {...props}>
      <path d="M14 8H8V14H6V8H0V6H6V0H8V6H14V8Z" fill="white" />
    </svg>
  );
}

export function QuestionMarkCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M7.99991 1.33301C11.6818 1.33301 14.6666 4.31776 14.6666 7.99966C14.6666 11.6815 11.6818 14.6664 7.99991 14.6664C4.31803 14.6664 1.33325 11.6816 1.33325 7.99966C1.33325 4.31776 4.31803 1.33301 7.99991 1.33301ZM7.99991 10.1664C7.53963 10.1664 7.16653 10.5394 7.16653 10.9997C7.16653 11.4599 7.53966 11.833 7.99988 11.833C8.4601 11.833 8.83322 11.4599 8.83322 10.9997C8.83322 10.5394 8.4601 10.1664 7.99988 10.1664M7.88863 4.24973C7.23972 4.24973 6.69431 4.42651 6.25306 4.7791C5.73019 5.20148 5.46897 5.82523 5.46897 6.65091H6.88653V6.64141C6.88653 6.32638 6.95288 6.06798 7.08528 5.86641C7.26794 5.59548 7.56425 5.45985 7.97388 5.45985C8.22597 5.45985 8.44053 5.52604 8.61669 5.65816C8.83713 5.84123 8.94772 6.11832 8.94772 6.49016C8.94772 6.72338 8.89072 6.93123 8.77741 7.1141C8.68288 7.27791 8.53166 7.43848 8.32341 7.59613C7.88235 7.8986 7.59553 8.19801 7.46341 8.49435C7.34994 8.7401 7.29294 9.13082 7.29294 9.66635H8.62622C8.62622 9.31335 8.67313 9.04885 8.7681 8.87229C8.8436 8.72735 9.00132 8.57307 9.24082 8.4091C9.65691 8.1002 9.95285 7.81335 10.1294 7.54866C10.3436 7.23366 10.4509 6.86488 10.4509 6.44251C10.4509 5.5672 10.0949 4.94632 9.38235 4.58063C8.95406 4.3601 8.45616 4.24966 7.88866 4.24966" fill="url(#questionmarkcircle-paint0_linear_12164_126198)" />
      <defs>
        <linearGradient id="questionmarkcircle-paint0_linear_12164_126198" x1="7.99992" y1="1.33301" x2="7.99992" y2="14.6664" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C75E1" />
          <stop offset="1" stopColor="#2151F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SocialFacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 40" fill="none" {...props}>
      <path d="M20.4541 0.526367C31.4714 0.526367 40.3828 9.25607 40.3828 20C40.3828 30.7439 31.4714 39.4736 20.4541 39.4736C9.43704 39.4734 0.526367 30.7438 0.526367 20C0.526367 9.25621 9.43704 0.526601 20.4541 0.526367Z" stroke="white" strokeWidth="1.05263" />
      <path d="M21.7099 21.5131H23.392L24.0649 18.8815H21.7099V17.5657C21.7099 16.8881 21.7099 16.2499 23.0556 16.2499H24.0649V14.0394C23.8455 14.0111 23.0173 13.9473 22.1426 13.9473C20.3158 13.9473 19.0185 15.0374 19.0185 17.0394V18.8815H17V21.5131H19.0185V27.1052H21.7099V21.5131Z" fill="white" />
    </svg>
  );
}

export function SocialInstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 40" fill="none" {...props}>
      <path d="M20.9932 0.526367C32.3207 0.526542 41.459 9.26883 41.459 20C41.459 30.7312 32.3207 39.4735 20.9932 39.4736C9.6655 39.4736 0.526367 30.7313 0.526367 20C0.526367 9.26872 9.6655 0.526367 20.9932 0.526367Z" stroke="white" strokeWidth="1.05263" />
      <path d="M21.1455 22.4572C21.8593 22.4572 22.5439 22.1984 23.0486 21.7378C23.5533 21.2772 23.8369 20.6525 23.8369 20.0011C23.8369 19.3497 23.5533 18.7249 23.0486 18.2643C22.5439 17.8037 21.8593 17.5449 21.1455 17.5449C20.4317 17.5449 19.7471 17.8037 19.2424 18.2643C18.7377 18.7249 18.4541 19.3497 18.4541 20.0011C18.4541 20.6525 18.7377 21.2772 19.2424 21.7378C19.7471 22.1984 20.4317 22.4572 21.1455 22.4572Z" stroke="white" strokeWidth="1.57895" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.0908 22.4571V17.5448C15.0908 16.7305 15.4453 15.9496 16.0762 15.3738C16.7071 14.7981 17.5628 14.4746 18.4551 14.4746H23.8378C24.7301 14.4746 25.5858 14.7981 26.2167 15.3738C26.8476 15.9496 27.2021 16.7305 27.2021 17.5448V22.4571C27.2021 23.2713 26.8476 24.0522 26.2167 24.628C25.5858 25.2038 24.7301 25.5272 23.8378 25.5272H18.4551C17.5628 25.5272 16.7071 25.2038 16.0762 24.628C15.4453 24.0522 15.0908 23.2713 15.0908 22.4571Z" stroke="white" strokeWidth="1.57895" />
      <path d="M24.8462 16.6299L24.8524 16.623" stroke="white" strokeWidth="1.57895" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SocialYoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 40" fill="none" {...props}>
      <path d="M20.4541 0.526367C31.4714 0.526367 40.3828 9.25607 40.3828 20C40.3828 30.7439 31.4714 39.4736 20.4541 39.4736C9.43704 39.4734 0.526367 30.7438 0.526367 20C0.526367 9.25621 9.43704 0.526601 20.4541 0.526367Z" stroke="white" strokeWidth="1.05263" />
      <path d="M21.6404 20.0005L19.4424 21.2286V18.7725L21.6404 20.0005Z" fill="white" stroke="white" strokeWidth="1.57895" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.1055 20.435V19.5655C14.1055 17.7879 14.1055 16.8988 14.6738 16.3271C15.2428 15.7548 16.1383 15.7303 17.9287 15.6805C18.7765 15.6572 19.6431 15.6406 20.3854 15.6406C21.127 15.6406 21.9937 15.6572 22.8421 15.6805C24.6325 15.7303 25.528 15.7548 26.0963 16.3271C26.6653 16.8988 26.6653 17.7885 26.6653 19.5655V20.4344C26.6653 22.2126 26.6653 23.1012 26.097 23.6734C25.528 24.2451 24.6331 24.2703 22.8421 24.3194C21.9943 24.3433 21.1277 24.3599 20.3854 24.3599C19.5663 24.3575 18.7474 24.344 17.9287 24.3194C16.1383 24.2703 15.2428 24.2457 14.6738 23.6734C14.1055 23.1012 14.1055 22.212 14.1055 20.435Z" stroke="white" strokeWidth="1.57895" />
    </svg>
  );
}

export function SocialLinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 40" fill="none" {...props}>
      <path d="M20.9932 0.526367C32.3207 0.526546 41.459 9.26883 41.459 20C41.459 30.7312 32.3207 39.4735 20.9932 39.4736C9.66551 39.4736 0.526367 30.7313 0.526367 20C0.526367 9.26872 9.66551 0.526367 20.9932 0.526367Z" stroke="white" strokeWidth="1.05263" />
      <path fillRule="evenodd" clipRule="evenodd" d="M19.8616 18.7978H22.194V19.8526C22.53 19.2459 23.3916 18.7008 24.6859 18.7008C27.1671 18.7008 27.7561 19.9085 27.7561 22.1242V26.2277H25.2442V22.6288C25.2442 21.367 24.9082 20.6554 24.0529 20.6554C22.8666 20.6554 22.3736 21.4223 22.3736 22.6282V26.2277H19.8616V18.7978ZM15.5542 26.1308H18.0662V18.7008H15.5542V26.1308ZM18.426 16.2782C18.4261 16.4693 18.3844 16.6586 18.3032 16.835C18.222 17.0114 18.103 17.1714 17.9532 17.3056C17.6495 17.5797 17.2384 17.7331 16.8102 17.7321C16.3828 17.7319 15.9727 17.5788 15.6685 17.3062C15.5192 17.1715 15.4006 17.0113 15.3196 16.8349C15.2386 16.6585 15.1967 16.4693 15.1963 16.2782C15.1963 15.8922 15.3658 15.5227 15.6692 15.2501C15.973 14.9771 16.3833 14.824 16.8109 14.8242C17.2391 14.8242 17.6499 14.9776 17.9532 15.2501C18.2559 15.5227 18.426 15.8922 18.426 16.2782Z" fill="white" />
    </svg>
  );
}

export function SocialXIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 40" fill="none" {...props}>
      <path d="M20.4541 0.526367C31.4714 0.526367 40.3828 9.25607 40.3828 20C40.3828 30.7439 31.4714 39.4736 20.4541 39.4736C9.43704 39.4734 0.526367 30.7438 0.526367 20C0.526367 9.25621 9.43704 0.526605 20.4541 0.526367Z" stroke="white" strokeWidth="1.05263" />
      <g clipPath="url(#socialx-clip0_40000439_5945)">
        <mask id="socialx-mask0_40000439_5945" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="13" y="13">
          <path d="M13.0598 13H27.0598V27H13.0598V13Z" fill="white" />
        </mask>
        <g mask="url(#socialx-mask0_40000439_5945)">
          <path d="M24.0848 13.6562H26.2318L21.5418 19.0303L27.0598 26.3442H22.7398L19.3538 21.9093L15.4838 26.3442H13.3348L18.3508 20.5942L13.0598 13.6572H17.4898L20.5458 17.7102L24.0848 13.6562ZM23.3298 25.0562H24.5198L16.8398 14.8772H15.5638L23.3298 25.0562Z" fill="white" />
        </g>
      </g>
      <defs>
        <clipPath id="socialx-clip0_40000439_5945">
          <rect fill="white" transform="translate(13.0598 13)" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function SocialDiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" {...props}>
      <rect x="0.5" y="0.5" rx="19.5" stroke="white" />
      <path d="M25.6392 14.4431C24.5311 13.9265 23.3313 13.5516 22.0815 13.335C22.0595 13.3353 22.0386 13.3443 22.0232 13.36C21.8732 13.6349 21.6982 13.9932 21.5816 14.2681C20.256 14.0683 18.9079 14.0683 17.5823 14.2681C17.4656 13.9848 17.2907 13.6349 17.1323 13.36C17.124 13.3433 17.099 13.335 17.074 13.335C15.8242 13.5516 14.6328 13.9265 13.5163 14.4431C13.508 14.4431 13.4996 14.4514 13.4913 14.4598C11.225 17.8508 10.6001 21.1503 10.9084 24.4164C10.9084 24.433 10.9168 24.4497 10.9334 24.458C12.4332 25.5579 13.8746 26.2244 15.2993 26.666C15.3243 26.6743 15.3493 26.666 15.3577 26.6493C15.6909 26.1911 15.9909 25.7078 16.2492 25.1996C16.2658 25.1663 16.2492 25.1329 16.2158 25.1246C15.7409 24.9413 15.291 24.7247 14.8494 24.4747C14.8161 24.458 14.8161 24.4081 14.8411 24.3831C14.9327 24.3164 15.0244 24.2414 15.116 24.1748C15.1327 24.1581 15.1577 24.1581 15.1743 24.1664C18.0405 25.4745 21.1317 25.4745 23.9645 24.1664C23.9812 24.1581 24.0062 24.1581 24.0228 24.1748C24.1145 24.2497 24.2061 24.3164 24.2978 24.3914C24.3311 24.4164 24.3311 24.4664 24.2894 24.483C23.8562 24.7413 23.3979 24.9496 22.923 25.1329C22.8897 25.1413 22.8814 25.1829 22.8897 25.2079C23.1563 25.7162 23.4563 26.1994 23.7812 26.6577C23.8062 26.666 23.8312 26.6743 23.8562 26.666C25.2893 26.2244 26.7307 25.5579 28.2304 24.458C28.2471 24.4497 28.2554 24.433 28.2554 24.4164C28.622 20.642 27.6472 17.3676 25.6725 14.4598C25.6642 14.4514 25.6559 14.4431 25.6392 14.4431ZM16.6824 22.4251C15.8242 22.4251 15.1077 21.6335 15.1077 20.6587C15.1077 19.6839 15.8076 18.8923 16.6824 18.8923C17.5656 18.8923 18.2655 19.6922 18.2572 20.6587C18.2572 21.6335 17.5573 22.4251 16.6824 22.4251ZM22.4898 22.4251C21.6316 22.4251 20.915 21.6335 20.915 20.6587C20.915 19.6839 21.6149 18.8923 22.4898 18.8923C23.3729 18.8923 24.0728 19.6922 24.0645 20.6587C24.0645 21.6335 23.3729 22.4251 22.4898 22.4251Z" fill="white" />
    </svg>
  );
}

export function CheckCircleFilledIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg style={{ position: "relative", top: "0.5px" }} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" viewBox="0 0 224 224" {...props}>
      <g fill="none" fillRule="nonzero" stroke="none" strokeWidth="1" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10" strokeDasharray="" strokeDashoffset="0" style={{ mixBlendMode: "normal", fill: "rgb(77, 79, 225) !important" }}>
        <path d="M0,224v-224h224v224z" fill="none" />
        <g>
          <path d="M112,18.66667c-51.548,0 -93.33333,41.78533 -93.33333,93.33333c0,51.548 41.78533,93.33333 93.33333,93.33333c51.548,0 93.33333,-41.78533 93.33333,-93.33333c0,-51.548 -41.78533,-93.33333 -93.33333,-93.33333zM165.26533,90.59867l-65.33333,65.33333c-1.82,1.82 -4.20933,2.73467 -6.59867,2.73467c-2.38933,0 -4.77867,-0.91467 -6.59867,-2.73467l-28,-28c-3.64933,-3.64933 -3.64933,-9.548 0,-13.19733c3.64933,-3.64933 9.548,-3.64933 13.19733,0l21.40133,21.40133l58.73467,-58.73467c3.64933,-3.64933 9.548,-3.64933 13.19733,0c3.64933,3.64933 3.64933,9.548 0,13.19733z" fill="#4D4FE1" />
        </g>
      </g>
    </svg>
  );
}
