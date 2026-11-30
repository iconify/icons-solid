import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wquehubhv.css';
import '../../css/n/n6k6edcsk.css';
import '../../css/u/ucv6uxbbg.css';
import '../../css/h/h4b65tz3x.css';
import '../../css/a/azr9y_boi.css';
import '../../css/v/vt0bp4ilj.css';
import '../../css/h/hjsb_-3xl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wquehubhv"/><path class="n6k6edcsk"/><path class="wquehubhv"/><path class="ucv6uxbbg"/><path class="h4b65tz3x"/><path class="azr9y_boi"/><path class="n6k6edcsk"/><path class="vt0bp4ilj"/><path class="hjsb_-3xl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:campsite-duotone"} {...others} />);
}

export default Component;
