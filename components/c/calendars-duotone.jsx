import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vp5d6kbfg.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/v/v3erjuijs.css';
import '../../css/g/g0sko_nvk.css';
import '../../css/d/dae-iqbwf.css';
import '../../css/y/yi4c0ob8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vp5d6kbfg"/><path class="xhoh5ub6f"/><path class="v3erjuijs"/><path class="g0sko_nvk"/><path class="dae-iqbwf"/><path class="yi4c0ob8q"/><path class="vp5d6kbfg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendars-duotone"} {...others} />);
}

export default Component;
