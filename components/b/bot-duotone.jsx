import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d-2cwwhcx.css';
import '../../css/w/w7_vazn9d.css';
import '../../css/j/jf_jxl9ge.css';
import '../../css/z/zs2gk_6va.css';
import '../../css/q/qe86790ub.css';
import '../../css/q/qj6t36bdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d-2cwwhcx"/><path class="w7_vazn9d"/><path class="d-2cwwhcx"/><path class="jf_jxl9ge"/><path class="zs2gk_6va"/><path class="qe86790ub"/><path class="qj6t36bdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bot-duotone"} {...others} />);
}

export default Component;
