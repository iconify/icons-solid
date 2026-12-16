import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/ij92_kw_m.css';
import '../../css/s/stm8fhitl.css';
import '../../css/h/hvv_ebkct.css';
import '../../css/o/o4i952lyw.css';
import '../../css/p/pqeveht9o.css';
import '../../css/q/qbieo_b1p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ij92_kw_m wm-shadow"/><path class="stm8fhitl wm-shadow"/><path class="hvv_ebkct"/><path class="o4i952lyw"/><path class="pqeveht9o"/><path class="qbieo_b1p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:newspaper"} {...others} />);
}

export default Component;
