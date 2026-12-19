import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmv0iab5b.css';
import '../../css/e/e-k-tnwgo.css';
import '../../css/t/tv1-mybhi.css';
import '../../css/h/hpn4uj4yz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dmv0iab5b"/><path class="e-k-tnwgo"/><path class="tv1-mybhi"/><path class="hpn4uj4yz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-disscount-bulk"} {...others} />);
}

export default Component;
