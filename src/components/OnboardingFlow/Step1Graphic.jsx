import React, { useEffect, useRef } from 'react';

const Step1Graphic = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const lines = containerRef.current.querySelectorAll('.flow-line');
      lines.forEach((line) => {
        // Randomize delay between 0 and 8 seconds
        const randomDelay = Math.random() * 8;
        line.style.animationDelay = `${randomDelay}s`;
      });
    }
  }, []);

  const svgContent = `
<svg width="733" height="195" viewBox="0 0 733 195" fill="none" xmlns="http://www.w3.org/2000/svg">
<style>
  .flow-line {
    stroke-dasharray: 12 1000;
    stroke-dashoffset: 1000;
    animation: flow 8s linear infinite;
    opacity: 0;
  }
  
  @keyframes flow {
    0% { stroke-dashoffset: 1000; opacity: 0; }
    5% { opacity: 1; }
    35% { opacity: 1; }
    40% { stroke-dashoffset: 0; opacity: 0; }
    100% { stroke-dashoffset: 0; opacity: 0; }
  }
</style>
<g>
  <!-- Background Paths -->
  <path d="M340.441 87.3H242.333C236.39 87.3 230.657 85.0946 226.247 81.1109L175.734 35.4891C171.323 31.5054 165.591 29.3 159.648 29.3H70.9143" stroke="url(#paint0_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round"/>
  <path d="M434.925 87.3H521.68C529.606 87.3 537.02 83.3875 541.493 76.845L586.676 10.755C591.149 4.21253 598.563 0.299988 606.488 0.299988H684.561" stroke="url(#paint1_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round"/>
  <circle cx="430.947" cy="87.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <path d="M434.925 112.3H521.269C523.735 112.3 526.179 112.756 528.479 113.645L617.264 147.955C619.563 148.844 622.008 149.3 624.473 149.3H699.479" stroke="url(#paint2_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round" stroke-dasharray="6 6"/>
  <path d="M435.92 123.3H498.565C503.6 123.3 508.508 124.884 512.594 127.828L598.572 189.772C602.658 192.716 607.566 194.3 612.602 194.3H732.3" stroke="url(#paint3_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round"/>
  <path d="M434.925 99.3H546.126C551.935 99.3 557.456 96.7746 561.255 92.3805L603.758 43.2195C607.558 38.8254 613.079 36.3 618.888 36.3H711.414" stroke="url(#paint4_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round" stroke-dasharray="6 6"/>
  <path d="M339.447 112.3H253.806C251.323 112.3 248.863 112.762 246.549 113.663L158.526 147.937C156.213 148.838 153.752 149.3 151.27 149.3H76.8816" stroke="url(#paint5_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round" stroke-dasharray="6 6"/>
  <circle cx="343.425" cy="87.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <path d="M339.447 123.3H265.576C261.208 123.3 256.923 124.492 253.182 126.748L151.85 187.852C148.11 190.108 143.825 191.3 139.457 191.3H0.300044" stroke="url(#paint6_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round"/>
  <circle cx="430.947" cy="99.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <path d="M340.441 99.3H217.023C213.918 99.3 210.855 98.577 208.078 97.1882L158.53 72.4118C155.752 71.023 152.69 70.3 149.585 70.3H46.0501" stroke="url(#paint7_linear_1637_8016)" stroke-width="0.6" stroke-linecap="round" stroke-dasharray="6 6"/>
  <circle cx="343.425" cy="99.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <circle cx="430.947" cy="111.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <circle cx="343.425" cy="111.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <circle cx="430.947" cy="123.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>
  <circle cx="343.425" cy="123.3" r="3.29184" fill="#2A1E1A" stroke="#251B19" stroke-width="0.6"/>

  <!-- Pulse Overlays -->
  <path class="flow-line" d="M340.441 87.3H242.333C236.39 87.3 230.657 85.0946 226.247 81.1109L175.734 35.4891C171.323 31.5054 165.591 29.3 159.648 29.3H70.9143" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M434.925 87.3H521.68C529.606 87.3 537.02 83.3875 541.493 76.845L586.676 10.755C591.149 4.21253 598.563 0.299988 606.488 0.299988H684.561" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M434.925 112.3H521.269C523.735 112.3 526.179 112.756 528.479 113.645L617.264 147.955C619.563 148.844 622.008 149.3 624.473 149.3H699.479" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M435.92 123.3H498.565C503.6 123.3 508.508 124.884 512.594 127.828L598.572 189.772C602.658 192.716 607.566 194.3 612.602 194.3H732.3" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M434.925 99.3H546.126C551.935 99.3 557.456 96.7746 561.255 92.3805L603.758 43.2195C607.558 38.8254 613.079 36.3 618.888 36.3H711.414" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M339.447 112.3H253.806C251.323 112.3 248.863 112.762 246.549 113.663L158.526 147.937C156.213 148.838 153.752 149.3 151.27 149.3H76.8816" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M339.447 123.3H265.576C261.208 123.3 256.923 124.492 253.182 126.748L151.85 187.852C148.11 190.108 143.825 191.3 139.457 191.3H0.300044" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>
  <path class="flow-line" d="M340.441 99.3H217.023C213.918 99.3 210.855 98.577 208.078 97.1882L158.53 72.4118C155.752 71.023 152.69 70.3 149.585 70.3H46.0501" stroke="#FF5100" stroke-width="1.2" stroke-linecap="round"/>

  <!-- Center Chip Design -->
  <rect x="343.306" y="61.4197" width="87.7605" height="87.7605" rx="24" fill="#20120D"/>
  <rect x="343.506" y="61.6197" width="87.3605" height="87.3605" rx="23.8" stroke="#B44F11" stroke-opacity="0.18" stroke-width="0.4"/>
  <rect x="346.298" y="64.4116" width="81.7769" height="81.7769" rx="21" fill="#190801"/>
  <rect x="346.498" y="64.6116" width="81.3769" height="81.3769" rx="20.8" stroke="#401D07" stroke-width="0.4"/>
  <rect x="354.276" y="72.3898" width="65.8204" height="65.8204" rx="14" fill="#872D0A"/>
  <rect x="354.476" y="72.5898" width="65.4204" height="65.4204" rx="13.8" stroke="#7E360A" stroke-width="0.4"/>

  <mask id="mask0_1637_8016" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="357" y="75" width="61" height="61">
    <rect x="357.268" y="75.3817" width="59.8367" height="59.8367" rx="12" fill="white"/>
    <rect x="357.668" y="75.7817" width="59.0367" height="59.0367" rx="11.6" stroke="#D18E64" stroke-opacity="0.48" stroke-width="0.8"/>
  </mask>
  <g mask="url(#mask0_1637_8016)">
    <g filter="url(#filter3_f_1637_8016)">
      <rect x="347.295" y="135.218" width="79.7823" height="79.7823" rx="12" fill="#FF711B"/>
    </g>
    <g filter="url(#filter4_f_1637_8016)">
      <rect x="355.273" y="37.485" width="79.7823" height="47.8694" rx="23.9347" fill="#FF843A"/>
    </g>
    <g filter="url(#filter5_f_1637_8016)">
      <rect x="351.459" y="117.267" width="52.8558" height="9.97279" rx="4.98639" transform="rotate(38.1361 351.459 117.267)" fill="white"/>
    </g>
    <g filter="url(#filter6_f_1637_8016)">
      <rect x="357.442" y="117.267" width="52.8558" height="9.97279" rx="4.98639" transform="rotate(38.1361 357.442 117.267)" fill="white"/>
    </g>
    <g filter="url(#filter7_f_1637_8016)">
      <rect x="326.394" y="114.276" width="79.7823" height="21.9401" rx="10.9701" transform="rotate(18.6681 326.394 114.276)" fill="#FCA875"/>
    </g>
    <g filter="url(#filter8_f_1637_8016)">
      <rect x="316.28" y="128.237" width="80.4361" height="13.8776" rx="6.93879" transform="rotate(7.84987 316.28 128.237)" fill="#FFCAAA"/>
    </g>
    <g filter="url(#filter9_f_1637_8016)">
      <rect x="329.642" y="128.237" width="80.4361" height="31.3886" rx="15.6943" transform="rotate(7.84987 329.642 128.237)" fill="#FFBA90"/>
    </g>
    <g filter="url(#filter10_f_1637_8016)">
      <rect x="341.62" y="83.3599" width="80.4361" height="13.8776" rx="6.93879" transform="rotate(73.0371 341.62 83.3599)" fill="#FFCAAA"/>
    </g>
    <g filter="url(#filter11_f_1637_8016)">
      <rect x="332.336" y="72.1787" width="67.815" height="30.9156" rx="12" transform="rotate(-22.2866 332.336 72.1787)" fill="#E95A04"/>
    </g>
    <g filter="url(#filter12_f_1637_8016)">
      <rect x="327.349" y="70.1841" width="67.815" height="30.9156" rx="12" transform="rotate(-22.2866 327.349 70.1841)" fill="#FF6A10"/>
    </g>
    <g filter="url(#filter13_f_1637_8016)">
      <rect x="393.51" y="30.5041" width="67.815" height="30.9156" rx="12" transform="rotate(36.2754 393.51 30.5041)" fill="#FF6A10"/>
    </g>
    <g filter="url(#filter14_f_1637_8016)">
      <rect x="339.317" y="131.037" width="73.0121" height="14.6202" rx="7.31012" transform="rotate(-65.8567 339.317 131.037)" fill="#E35803"/>
    </g>
    <g filter="url(#filter15_f_1637_8016)">
      <rect x="391.706" y="43.4687" width="67.815" height="30.9156" rx="12" transform="rotate(43.9946 391.706 43.4687)" fill="#FF4800"/>
    </g>
    <g filter="url(#filter16_f_1637_8016)">
      <rect x="354.975" y="44.466" width="67.815" height="19.6712" rx="9.83562" transform="rotate(43.9946 354.975 44.466)" fill="#FF4800"/>
    </g>
    <g filter="url(#filter17_f_1637_8016)">
      <rect x="351.815" y="23.5231" width="67.815" height="30.9156" rx="12" transform="rotate(43.9946 351.815 23.5231)" fill="#FF4800"/>
    </g>
    <g filter="url(#filter18_f_1637_8016)">
      <rect x="418.632" y="51.4469" width="67.815" height="30.9156" rx="12" transform="rotate(43.9946 418.632 51.4469)" fill="#FF4800"/>
    </g>
    <g filter="url(#filter19_f_1637_8016)">
      <rect x="426.842" y="69.9559" width="70.961" height="11.2034" rx="5.60168" transform="rotate(92.8548 426.842 69.9559)" fill="#FF4800"/>
    </g>
    <g filter="url(#filter20_f_1637_8016)">
      <rect x="416.922" y="122.822" width="72.2063" height="15.1296" rx="7.56482" transform="rotate(-90.6467 416.922 122.822)" fill="#B02900"/>
    </g>
    <g filter="url(#filter21_f_1637_8016)">
      <rect x="409.941" y="166.737" width="72.2063" height="18.19" rx="9.09502" transform="rotate(-90.6467 409.941 166.737)" fill="#FF4800"/>
    </g>
    <g filter="url(#filter22_f_1637_8016)">
      <rect x="372.045" y="145.794" width="72.2063" height="18.19" rx="9.09502" transform="rotate(-90.6467 372.045 145.794)" fill="#FF6000"/>
    </g>
  </g>

  <path d="M396.126 89.5716L372.687 106.101C370.889 107.369 369.99 108.003 369.874 108.537C369.772 109.008 369.907 109.473 370.246 109.816C370.63 110.205 371.746 110.258 373.977 110.366C379.053 110.611 385.303 111.185 387.136 112.532C388.646 113.642 391.065 117.44 393.125 120.996C394.369 123.143 394.991 124.216 395.53 124.373C396.006 124.511 396.491 124.4 396.859 124.068C397.275 123.692 397.365 122.473 397.546 120.037L399.651 91.5674C399.763 90.0574 399.818 89.3024 399.538 88.8963C399.295 88.5431 398.903 88.3212 398.475 88.294C397.982 88.2627 397.364 88.699 396.126 89.5716Z" fill="url(#paint8_linear_1637_8016)"/>

  <!-- Brand Icons (Full Fidelity) -->
  <g transform="rotate(5.86146 149.311 59.3418)">
    <rect x="149.311" y="59.3418" width="27.9238" height="27.9238" rx="13.9619" fill="#212121" stroke="#282828" stroke-width="0.8"/>
    <g clip-path="url(#clip0_1637_8016)">
      <path d="M160.72 69.322C161.395 68.7495 162.284 68.4427 163.223 68.539C164.47 68.6671 165.488 69.4746 165.961 70.5669C166.488 70.3935 167.059 70.3256 167.645 70.3858C169.895 70.6168 171.531 72.6444 171.298 74.9143C171.065 77.1845 169.052 78.8375 166.801 78.6065C166.532 78.579 166.266 78.5246 166.007 78.4441C165.403 79.3023 164.367 79.8177 163.25 79.703C162.783 79.655 162.352 79.5017 161.978 79.2693C161.336 80.4334 160.042 81.1631 158.637 81.0189C157.174 80.8687 156.022 79.8147 155.676 78.467C155.463 78.49 155.244 78.4909 155.021 78.4681C153.279 78.2892 152.013 76.7172 152.194 74.9567C152.315 73.7769 153.055 72.8119 154.055 72.3576C153.906 71.891 153.849 71.3869 153.902 70.8686C154.11 68.8439 155.922 67.3714 157.95 67.5795C159.14 67.7017 160.14 68.3763 160.72 69.322Z" fill="#00A1E0"/>
    </g>
  </g>
  <g>
    <rect x="567.164" y="162.338" width="27.9238" height="27.9238" rx="13.9619" fill="#212121" stroke="#282828" stroke-width="0.8"/>
    <g clip-path="url(#clip1_1637_8016)">
      <path d="M587.417 169.8H579.733C579.733 170.72 580.098 171.602 580.749 172.253C581.399 172.903 582.282 173.269 583.202 173.269H584.617V174.636C584.619 176.55 586.17 178.101 588.084 178.102V170.467C588.084 170.098 587.786 169.8 587.417 169.8Z" fill="#2684FF"/>
      <path d="M583.615 173.629H575.931C575.932 175.543 577.483 177.094 579.397 177.096H580.813V178.467C580.815 180.381 582.368 181.931 584.282 181.931V174.296C584.282 173.927 583.983 173.629 583.615 173.629Z" fill="url(#paint13_linear_1637_8016)"/>
      <path d="M579.811 177.456H572.126C572.126 179.371 573.679 180.924 575.595 180.924H577.015V182.291C577.016 184.203 578.565 185.754 580.477 185.758V178.122C580.477 177.754 580.179 177.456 579.811 177.456Z" fill="url(#paint14_linear_1637_8016)"/>
    </g>
  </g>
  <g>
    <rect x="211.11" y="131.338" width="27.9238" height="27.9238" rx="13.9619" fill="#212121" stroke="#282828" stroke-width="0.8"/>
    <g clip-path="url(#clip2_1637_8016)">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M223.213 147.651L223.213 142.558L228.076 145.113L223.213 147.651ZM233.892 141.675C233.892 141.675 233.716 140.426 233.176 139.876C232.492 139.154 231.724 139.15 231.373 139.109C228.854 138.925 225.076 138.925 225.076 138.925H225.068C225.068 138.925 221.29 138.925 218.771 139.109C218.419 139.15 217.652 139.154 216.967 139.876C216.427 140.426 216.252 141.675 216.252 141.675C216.252 141.675 216.072 143.143 216.072 144.609V145.985C216.072 147.452 216.252 148.918 216.252 148.918C216.252 148.918 216.427 150.168 216.967 150.718C217.652 151.44 218.551 151.417 218.952 151.493C220.392 151.632 225.072 151.675 225.072 151.675C225.072 151.675 228.854 151.669 231.373 151.486C231.724 151.443 232.492 151.44 233.176 150.718C233.716 150.168 233.892 148.918 233.892 148.918C233.892 148.918 234.072 147.452 234.072 145.985V144.609C234.072 143.143 233.892 141.675 233.892 141.675Z" fill="#CE1312"/>
    </g>
  </g>
  <g>
    <rect x="630.816" y="22.3381" width="27.9238" height="27.9238" rx="13.9619" fill="#212121" stroke="#282828" stroke-width="0.8"/>
    <g clip-path="url(#clip3_1637_8016)">
      <path d="M644.778 46.3C650.301 46.3 654.778 41.8228 654.778 36.3C654.778 30.7771 650.301 26.3 644.778 26.3C639.255 26.3 634.778 30.7771 634.778 36.3C634.778 41.8228 639.255 46.3 644.778 46.3Z" fill="#FF7A59"/>
      <path fill-rule="evenodd" clip-rule="evenodd" d="M646.962 38.5059C646.215 38.5059 645.61 37.9068 645.61 37.1678C645.61 36.4287 646.215 35.8295 646.962 35.8295C647.709 35.8295 648.315 36.4285 648.315 37.1678C648.315 37.907 647.709 38.5059 646.962 38.5059ZM647.367 34.5914V33.4C647.525 33.3274 647.66 33.2112 647.754 33.0648C647.849 32.9185 647.9 32.7482 647.901 32.574V32.5465C647.901 32.043 647.484 31.6312 646.976 31.6312H646.948C646.44 31.6312 646.023 32.0432 646.023 32.5465V32.574C646.024 32.7482 646.075 32.9185 646.17 33.0648C646.264 33.2111 646.399 33.3274 646.557 33.4V34.5914C646.101 34.6602 645.671 34.8473 645.31 35.1342L642.007 32.5918C642.03 32.5081 642.043 32.4219 642.044 32.3351C642.044 31.7646 641.577 31.3016 641.001 31.3C640.425 31.2984 639.957 31.7607 639.957 32.3314C639.956 32.9021 640.422 33.3642 640.999 33.3652C641.179 33.3644 641.356 33.3167 641.513 33.2267L644.763 35.7287C644.47 36.1642 644.318 36.6783 644.325 37.2028C644.332 37.7272 644.499 38.237 644.803 38.6642L643.814 39.6428C643.697 39.6061 643.574 39.5952 643.452 39.6109C643.331 39.6266 643.214 39.6684 643.11 39.7335C643.006 39.7987 642.918 39.8856 642.851 39.9882C642.784 40.0908 642.74 40.2067 642.722 40.328C642.704 40.4493 642.712 40.573 642.747 40.6906C642.781 40.8082 642.841 40.917 642.922 41.0094C643.002 41.1018 643.102 41.1756 643.214 41.2258C643.325 41.2759 643.447 41.3013 643.569 41.3C644.043 41.3 644.427 40.9199 644.427 40.4514C644.426 40.369 644.413 40.2872 644.388 40.2088L645.364 39.2416C645.824 39.59 646.385 39.7785 646.962 39.7781C648.419 39.7781 649.6 38.6096 649.6 37.1678C649.6 35.8627 648.631 34.785 647.367 34.5914" fill="white"/>
    </g>
  </g>
  <g>
    <rect x="530.365" y="59.3381" width="27.9238" height="27.9238" rx="13.9619" fill="#212121" stroke="#282828" stroke-width="0.8"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M537.416 77.4475C537.903 77.4461 538.37 77.2519 538.714 76.9074C539.059 76.5628 539.252 76.0959 539.253 75.6087V73.7712H537.416C536.929 73.7722 536.462 73.9659 536.118 74.31C535.773 74.6541 535.579 75.1205 535.577 75.6075C535.578 76.6212 536.401 77.4437 537.415 77.445L537.416 77.4475ZM542.018 73.77C541.531 73.7713 541.064 73.9655 540.72 74.3101C540.376 74.6546 540.182 75.1216 540.181 75.6087V80.2125C540.183 81.2262 541.006 82.0475 542.018 82.05C542.505 82.0486 542.972 81.8546 543.316 81.5103C543.661 81.166 543.855 80.6994 543.856 80.2125V75.6075C543.855 75.1205 543.661 74.6539 543.316 74.3096C542.972 73.9653 542.505 73.7713 542.018 73.77Z" fill="#E01E5A"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M540.181 66.3887C540.182 67.4025 541.005 68.225 542.018 68.2262H543.856V66.3887C543.855 65.9018 543.661 65.4351 543.317 65.0905C542.973 64.746 542.507 64.5516 542.02 64.55C541.533 64.5513 541.066 64.7453 540.722 65.0896C540.377 65.4339 540.183 65.9006 540.182 66.3875L540.181 66.3887ZM543.856 70.9912C543.855 70.5043 543.661 70.0377 543.316 69.6934C542.972 69.3491 542.505 69.1551 542.018 69.1537H537.415C536.928 69.1551 536.461 69.3491 536.117 69.6934C535.772 70.0377 535.578 70.5043 535.577 70.9912C535.58 72.0062 536.402 72.8275 537.415 72.8287H542.02C542.507 72.8274 542.973 72.6334 543.318 72.2891C543.662 71.9448 543.855 71.4782 543.856 70.9912Z" fill="#36C5F0"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M546.636 72.83C547.123 72.8287 547.589 72.6347 547.934 72.2903C548.278 71.946 548.472 71.4794 548.473 70.9925V66.3875C548.472 65.9018 548.278 65.4344 547.934 65.0901C547.59 64.7458 547.124 64.5516 546.637 64.55C546.15 64.5513 545.684 64.7453 545.339 65.0896C544.995 65.4339 544.801 65.9006 544.8 66.3875V70.9925C544.802 72.005 545.622 72.8275 546.636 72.83ZM551.238 69.1537C550.751 69.1551 550.285 69.3491 549.94 69.6934C549.596 70.0377 549.402 70.5043 549.401 70.9912V72.8287H551.238C551.725 72.8278 552.192 72.6341 552.537 72.29C552.881 71.9459 553.075 71.4794 553.077 70.9925C553.076 70.5056 552.882 70.0389 552.537 69.6946C552.193 69.3503 551.726 69.1563 551.24 69.155L551.238 69.1537Z" fill="#2EB67D"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M544.798 75.6088C544.801 76.6225 545.622 77.445 546.636 77.4463H551.24C551.726 77.445 552.193 77.2511 552.537 76.9071C552.881 76.563 553.075 76.0967 553.077 75.61C553.076 75.1231 552.882 74.6565 552.537 74.3122C552.193 73.9679 551.727 73.7738 551.24 73.7725H546.636C546.149 73.7738 545.682 73.9679 545.338 74.3122C544.994 74.6565 544.8 75.1218 544.798 75.6088ZM548.473 80.2113C548.472 79.7243 548.278 79.2577 547.934 78.9134C547.589 78.5691 547.123 78.3751 546.636 78.3738H544.798V80.2113C544.801 81.2263 545.622 82.0475 546.636 82.0488C547.123 82.0475 547.589 81.8534 547.934 81.5091C548.278 81.1648 548.472 80.6982 548.473 80.2113Z" fill="#ECB22E"/>
  </g>
</g>

<defs>
  <filter id="filter3_f_1637_8016" x="307.295" y="95.2183" width="159.782" height="159.782" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter4_f_1637_8016" x="315.273" y="-2.51495" width="159.782" height="127.869" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter5_f_1637_8016" x="307.315" y="79.282" width="123.703" height="116.455" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter6_f_1637_8016" x="313.299" y="79.282" width="123.703" height="116.455" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter7_f_1637_8016" x="282.302" y="77.2067" width="156.745" height="120.461" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter8_f_1637_8016" x="303.267" y="117.119" width="103.814" height="46.9697" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="6" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter9_f_1637_8016" x="267.349" y="70.2319" width="199.98" height="158.091" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="30" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter10_f_1637_8016" x="318.067" y="73.0806" width="57.3" height="101.544" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="6" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter11_f_1637_8016" x="295.99" y="10.1147" width="147.165" height="127.016" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter12_f_1637_8016" x="311.003" y="28.1201" width="107.165" height="87.0161" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter13_f_1637_8016" x="359.992" y="15.2781" width="103.415" height="95.4995" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter14_f_1637_8016" x="321.665" y="46.7602" width="78.5073" height="107.908" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter15_f_1637_8016" x="355.2" y="28.4366" width="100.324" height="99.4086" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter16_f_1637_8016" x="305.383" y="8.5379" width="134.306" height="133.111" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter17_f_1637_8016" x="315.309" y="8.49109" width="100.324" height="99.4086" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter18_f_1637_8016" x="382.126" y="36.4149" width="100.324" height="99.4086" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter19_f_1637_8016" x="372.39" y="29.6699" width="94.1797" height="150.887" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter20_f_1637_8016" x="396.192" y="30.5346" width="55.7739" height="112.203" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="10" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter21_f_1637_8016" x="369.228" y="54.4319" width="98.7998" height="152.203" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter22_f_1637_8016" x="331.332" y="33.4891" width="98.7998" height="152.203" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter24_f_1637_8016" x="356.249" y="102.2" width="42.9773" height="34.2" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="0.5" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter25_f_1637_8016" x="375.596" y="74.65" width="42.0772" height="33.3" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="0.3" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter26_f_1637_8016" x="375.146" y="74.2" width="42.9773" height="34.2" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="0.5" result="effect1_foregroundBlur_1637_8016"/>
  </filter>
  <filter id="filter27_f_1637_8016" x="356.299" y="102.25" width="42.8772" height="34.1" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur stdDeviation="0.5" result="effect1_foregroundBlur_1637_8016"/>
  </filter>

  <!-- Full fidelity gradients restored from graphic (4).svg -->
  <linearGradient id="paint0_linear_1637_8016" x1="170.051" y1="33.8" x2="99.3329" y2="29.0025" gradientUnits="userSpaceOnUse">
    <stop stop-color="#322924"/><stop offset="1" stop-color="#30231D" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint1_linear_1637_8016" x1="629.86" y1="3.29999" x2="659.701" y2="6.76255" gradientUnits="userSpaceOnUse">
    <stop stop-color="#322924"/><stop offset="1" stop-color="#30231D" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint2_linear_1637_8016" x1="650.9" y1="149.3" x2="677.238" y2="149.3" gradientUnits="userSpaceOnUse">
    <stop stop-color="#373737"/><stop offset="1" stop-color="#262626" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint3_linear_1637_8016" x1="614.604" y1="194.3" x2="670.655" y2="201.725" gradientUnits="userSpaceOnUse">
    <stop stop-color="#322924"/><stop offset="1" stop-color="#30231D" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint4_linear_1637_8016" x1="688.056" y1="54.3" x2="713.988" y2="61.6257" gradientUnits="userSpaceOnUse">
    <stop stop-color="#373737"/><stop offset="1" stop-color="#262626" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint5_linear_1637_8016" x1="112.783" y1="131.3" x2="76.8827" y2="130.726" gradientUnits="userSpaceOnUse">
    <stop stop-color="#373737"/><stop offset="1" stop-color="#262626" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint6_linear_1637_8016" x1="225.096" y1="147.8" x2="118.043" y2="208.052" gradientUnits="userSpaceOnUse">
    <stop stop-color="#322924"/><stop offset="1" stop-color="#30231D" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint7_linear_1637_8016" x1="82.4644" y1="77.3" x2="57.9466" y2="69.9648" gradientUnits="userSpaceOnUse">
    <stop stop-color="#373737"/><stop offset="1" stop-color="#262626" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="paint8_linear_1637_8016" x1="398.166" y1="100.315" x2="391.684" y2="129.734" gradientUnits="userSpaceOnUse">
    <stop stop-color="#250D01"/><stop offset="1" stop-color="#FF5100"/>
  </linearGradient>
  <linearGradient id="paint13_linear_1637_8016" x1="584.117" y1="173.642" x2="580.868" y2="177.032" gradientUnits="userSpaceOnUse">
    <stop offset="0.18" stop-color="#0052CC"/><stop offset="1" stop-color="#2684FF"/>
  </linearGradient>
  <linearGradient id="paint14_linear_1637_8016" x1="580.533" y1="177.493" x2="576.775" y2="181.191" gradientUnits="userSpaceOnUse">
    <stop offset="0.18" stop-color="#0052CC"/><stop offset="1" stop-color="#2684FF"/>
  </linearGradient>

  <clipPath id="clip0_1637_8016">
    <rect width="19" height="19" fill="white" transform="translate(153.294 64.236) rotate(5.86146)"/>
  </clipPath>
  <clipPath id="clip1_1637_8016">
    <rect width="16" height="16" fill="white" transform="translate(572.126 169.8)"/>
  </clipPath>
  <clipPath id="clip2_1637_8016">
    <rect width="18" height="18" fill="white" transform="translate(216.072 136.3)"/>
  </clipPath>
  <clipPath id="clip3_1637_8016">
    <rect width="20" height="20" fill="white" transform="translate(634.778 26.3)"/>
  </clipPath>
</defs>
</svg>
`;

  return (
    <div 
      ref={containerRef}
      className="animated-step1-graphic-wrapper"
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

export default Step1Graphic;
