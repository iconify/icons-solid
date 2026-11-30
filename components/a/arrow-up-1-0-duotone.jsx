import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/g/gjab3kbge.css';
import '../../css/u/uc661cbro.css';
import '../../css/a/a8ibb0bcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="yw227t0mb"/><path class="wd-bv-4yv"/><path class="gjab3kbge"/><path class="uc661cbro"/><path class="a8ibb0bcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-1-0-duotone"} {...others} />);
}

export default Component;
