import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l8pgqjbbp.css';
import '../../css/d/d4mid6bcb.css';
import '../../css/h/h4_m7v_pf.css';
import '../../css/a/aigig0bke.css';
import '../../css/k/k7n_g2ait.css';
import '../../css/g/g9pnypbwz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="l8pgqjbbp wm-shadow"/><path class="d4mid6bcb wm-shadow"/><path class="h4_m7v_pf"/><path class="aigig0bke"/><path class="k7n_g2ait"/><path class="g9pnypbwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bed-single"} {...others} />);
}

export default Component;
