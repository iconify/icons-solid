import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uzc8o1ozu.css';
import '../../css/v/vdz6-tb5k.css';
import '../../css/a/ai4jn_btu.css';
import '../../css/r/rb9ojy_gr.css';
import '../../css/y/yjd2c75_q.css';
import '../../css/j/jeum_ep6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uzc8o1ozu"/><path class="vdz6-tb5k"/><path class="ai4jn_btu"/><path class="rb9ojy_gr"/><path class="yjd2c75_q"/><path class="jeum_ep6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:task-bulk"} {...others} />);
}

export default Component;
