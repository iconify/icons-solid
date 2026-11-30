import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f9leffbnv.css';
import '../../css/g/g_tu0bbjw.css';
import '../../css/e/e_0pkubyq.css';
import '../../css/h/hl933l8np.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f9leffbnv"/><path class="g_tu0bbjw"/><path class="e_0pkubyq"/><path class="hl933l8np"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:signal-high"} {...others} />);
}

export default Component;
