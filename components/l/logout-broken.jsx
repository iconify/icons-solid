import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fr8geoeiy.css';
import '../../css/s/sdziit2qr.css';
import '../../css/v/vf1yg8b1v.css';
import '../../css/q/q0xjutbgx.css';
import '../../css/t/tdu9hhbds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="fr8geoeiy"/><path class="sdziit2qr"/><path class="vf1yg8b1v"/><path class="q0xjutbgx"/><path class="tdu9hhbds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout-broken"} {...others} />);
}

export default Component;
