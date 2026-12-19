import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i4z060bjw.css';
import '../../css/o/o1aed4nvx.css';
import '../../css/z/zba2wubhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i4z060bjw"/><path class="o1aed4nvx"/><path class="zba2wubhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-2-outline"} {...others} />);
}

export default Component;
