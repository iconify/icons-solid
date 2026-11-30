import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qtmbtl1in.css';
import '../../css/n/n0fbmmbbk.css';
import '../../css/j/jo7-3n6pk.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="qtmbtl1in"/><path class="n0fbmmbbk"/><path class="jo7-3n6pk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:sun"} {...others} />);
}

export default Component;
