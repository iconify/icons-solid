import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwu7o476y.css';
import '../../css/e/e918gdcyv.css';
import '../../css/b/bvh53lqgl.css';
import '../../css/a/aa0h738xe.css';
import '../../css/r/r8b1zr0or.css';
import '../../css/h/hz17_tlql.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kwu7o476y"/><path class="e918gdcyv"/><path class="bvh53lqgl"/><path class="aa0h738xe"/><path class="r8b1zr0or"/><path class="hz17_tlql"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-timer-outline"} {...others} />);
}

export default Component;
