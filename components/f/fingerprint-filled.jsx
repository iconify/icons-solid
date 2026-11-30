import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fhw49bc4u.css';
import '../../css/o/otrqgtyrx.css';
import '../../css/x/x8ttawbbq.css';
import '../../css/n/nlv3bebjy.css';
import '../../css/n/nud7ixbme.css';
import '../../css/p/pzpiqgb3u.css';
import '../../css/i/iobbn_a2e.css';
import '../../css/k/k9qdmzo-k.css';
import '../../css/i/iaaejab1m.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGmPQlabGi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fhw49bc4u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="otrqgtyrx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x8ttawbbq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nlv3bebjy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nud7ixbme"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pzpiqgb3u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iobbn_a2e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k9qdmzo-k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iaaejab1m"/></g></mask><rect mask="url(#SVGmPQlabGi)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fingerprint-filled"} {...others} />);
}

export default Component;
