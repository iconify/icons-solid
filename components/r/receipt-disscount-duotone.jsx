import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/klpatrehb.css';
import '../../css/e/e-k-tnwgo.css';
import '../../css/t/tv1-mybhi.css';
import '../../css/h/hpn4uj4yz.css';
import '../../css/j/jopu9wdju.css';
import '../../css/k/kn4ck1b7n.css';
import '../../css/r/r8agus-rp.css';
import '../../css/w/w3l8tnbmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="klpatrehb"/><path class="e-k-tnwgo"/><path class="tv1-mybhi"/><path class="hpn4uj4yz"/></g><path class="jopu9wdju"/><path class="kn4ck1b7n"/><path class="r8agus-rp"/><path class="w3l8tnbmn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-disscount-duotone"} {...others} />);
}

export default Component;
