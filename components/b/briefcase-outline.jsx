import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bvh53lqgl.css';
import '../../css/a/aa0h738xe.css';
import '../../css/p/pgelg97ai.css';
import '../../css/p/pnsxo9b2b.css';
import '../../css/l/lqlml-elh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bvh53lqgl"/><path class="aa0h738xe"/><path class="pgelg97ai"/><path class="pnsxo9b2b"/><path class="lqlml-elh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:briefcase-outline"} {...others} />);
}

export default Component;
