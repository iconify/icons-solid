import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fs0rb2xpp.css';
import '../../css/m/m3w7v2uro.css';
import '../../css/t/t2619b-rr.css';
import '../../css/n/nse0y3bga.css';
import '../../css/h/hyu-hdc8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fs0rb2xpp"/><path class="m3w7v2uro"/><path class="t2619b-rr"/><path class="nse0y3bga"/><path class="hyu-hdc8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:land-plot-duotone"} {...others} />);
}

export default Component;
