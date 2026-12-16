import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jsy7jzbjk.css';
import '../../css/c/c8fgw2b6a.css';
import '../../css/e/evw36hbvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jsy7jzbjk"/><path class="c8fgw2b6a wm-a"/><path class="evw36hbvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lungs-duo"} {...others} />);
}

export default Component;
