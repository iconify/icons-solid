import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sd24jtb6b.css';
import '../../css/m/mti16y02z.css';
import '../../css/w/w63kddbyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sd24jtb6b"/><path class="mti16y02z wm-a"/><path class="w63kddbyp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avocado-duo"} {...others} />);
}

export default Component;
