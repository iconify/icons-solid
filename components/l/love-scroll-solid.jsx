import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ah-gvjbcj.css';
import '../../css/j/jgc16vghh.css';
import '../../css/o/oufckfb_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ah-gvjbcj wm-k"/><path class="jgc16vghh wm-a"/><path class="oufckfb_h wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:love-scroll-solid"} {...others} />);
}

export default Component;
