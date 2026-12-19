import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ylrek2b8q.css';
import '../../css/f/fq75y8lks.css';
import '../../css/n/ndfyr0bot.css';
import '../../css/t/t-h46qddp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ylrek2b8q"/><path class="fq75y8lks"/><path class="ndfyr0bot"/><path class="t-h46qddp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-outline"} {...others} />);
}

export default Component;
