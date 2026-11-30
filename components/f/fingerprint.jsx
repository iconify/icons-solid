import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fhw49bc4u.css';
import '../../css/o/otrqgtyrx.css';
import '../../css/x/x8ttawbbq.css';
import '../../css/n/nlv3bebjy.css';
import '../../css/n/nud7ixbme.css';
import '../../css/p/pzpiqgb3u.css';
import '../../css/i/iobbn_a2e.css';
import '../../css/k/k9qdmzo-k.css';
import '../../css/i/iaaejab1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fhw49bc4u"/><path class="otrqgtyrx"/><path class="x8ttawbbq"/><path class="nlv3bebjy"/><path class="nud7ixbme"/><path class="pzpiqgb3u"/><path class="iobbn_a2e"/><path class="k9qdmzo-k"/><path class="iaaejab1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fingerprint"} {...others} />);
}

export default Component;
