import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n2ndx3j5f.css';
import '../../css/j/jcd23ybgg.css';
import '../../css/l/le_m-7b1y.css';
import '../../css/h/h-rhgcb0e.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="n2ndx3j5f"/><path class="jcd23ybgg"/><path class="le_m-7b1y"/><path class="h-rhgcb0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:traffic-light"} {...others} />);
}

export default Component;
