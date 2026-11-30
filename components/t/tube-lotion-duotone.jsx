import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f0ml36fde.css';
import '../../css/j/jihkmta3c.css';
import '../../css/q/qtr4db1jn.css';
import '../../css/e/e1jy21bsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f0ml36fde"/><path class="jihkmta3c"/><path class="qtr4db1jn"/><path class="jihkmta3c"/><path class="e1jy21bsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tube-lotion-duotone"} {...others} />);
}

export default Component;
