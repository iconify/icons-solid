import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/e/elc06ob4j.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/r/r_e_atbez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="elc06ob4j"/><path class="l0v-b4kbr"/><path class="r_e_atbez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-indian-rupee-duotone"} {...others} />);
}

export default Component;
