import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfkbj3byg.css';
import '../../css/q/q2x1mubhr.css';
import '../../css/f/f9v-1-bdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mfkbj3byg"/><path class="q2x1mubhr"/><path class="f9v-1-bdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:layer-bulk"} {...others} />);
}

export default Component;
