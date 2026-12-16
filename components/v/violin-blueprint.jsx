import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/cxvh0bckh.css';
import '../../css/p/p3hvh1y7f.css';
import '../../css/o/o3ggb2czz.css';
import '../../css/r/rh1f8ibqm.css';
import '../../css/j/ji9zcmdem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="cxvh0bckh wm-deco"/><path class="p3hvh1y7f wm-deco"/><path class="o3ggb2czz wm-deco"/><path class="rh1f8ibqm wm-k"/><path class="ji9zcmdem wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:violin-blueprint"} {...others} />);
}

export default Component;
