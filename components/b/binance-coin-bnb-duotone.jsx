import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/snhqai-_x.css';
import '../../css/c/c1czlibto.css';
import '../../css/e/eavu737la.css';
import '../../css/y/yx_mnsbbx.css';
import '../../css/f/fsari1bel.css';
import '../../css/a/akaq-duoo.css';
import '../../css/g/gf3pkxbtt.css';
import '../../css/x/xqcb6tytv.css';
import '../../css/p/pyr-rek4u.css';
import '../../css/s/sxpuo2bpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="snhqai-_x"/><path class="c1czlibto"/><path class="eavu737la"/><path class="yx_mnsbbx"/><path class="fsari1bel"/></g><path class="akaq-duoo"/><path class="gf3pkxbtt"/><path class="xqcb6tytv"/><path class="pyr-rek4u"/><path class="sxpuo2bpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb-duotone"} {...others} />);
}

export default Component;
