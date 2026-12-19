import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nitp-el6u.css';
import '../../css/s/sd_psccic.css';
import '../../css/v/vhu2oi0zg.css';
import '../../css/n/n7i2qfb9a.css';
import '../../css/l/lhuo69bdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nitp-el6u"/><path class="sd_psccic"/><path class="vhu2oi0zg"/><path class="n7i2qfb9a"/><path class="lhuo69bdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crop-outline"} {...others} />);
}

export default Component;
