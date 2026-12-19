import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c_l3zftln.css';
import '../../css/x/xjlhgn6jt.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c_l3zftln"/><path class="xjlhgn6jt"/><path class="yamg4jbks"/><path class="u4_561ami"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-time-bulk"} {...others} />);
}

export default Component;
