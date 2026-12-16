import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y265b1d3k.css';
import '../../css/l/loq6qxb3h.css';
import '../../css/p/p_yd2nbja.css';
import '../../css/t/ti8aztafw.css';
import '../../css/z/z1i87kcsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow y265b1d3k"/><path class="loq6qxb3h wm-shadow"/><path class="p_yd2nbja"/><path class="ti8aztafw"/><path class="z1i87kcsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:trumpet"} {...others} />);
}

export default Component;
