import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lz8x5xbwl.css';
import '../../css/e/eza7l-bwd.css';
import '../../css/z/zd7iar0ct.css';
import '../../css/c/cjxb4mpjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lz8x5xbwl"/><path class="eza7l-bwd"/><path class="zd7iar0ct"/><path class="cjxb4mpjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-dislike-bulk"} {...others} />);
}

export default Component;
