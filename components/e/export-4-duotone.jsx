import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/m/mphrb1b5h.css';
import '../../css/e/e0dpxi4ck.css';
import '../../css/h/hskggl-oo.css';
import '../../css/s/s52j3bcpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="mphrb1b5h"/></g><path class="e0dpxi4ck"/><path class="hskggl-oo"/><path class="s52j3bcpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-4-duotone"} {...others} />);
}

export default Component;
