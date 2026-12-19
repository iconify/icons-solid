import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j3itwzsvo.css';
import '../../css/t/t0q6gg6cn.css';
import '../../css/o/o_6zg97ws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j3itwzsvo"/><path class="t0q6gg6cn"/><path class="o_6zg97ws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-bold"} {...others} />);
}

export default Component;
