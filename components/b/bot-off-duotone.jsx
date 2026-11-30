import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ouqdgxbiw.css';
import '../../css/s/s-51srb8g.css';
import '../../css/j/jf_jxl9ge.css';
import '../../css/z/zs2gk_6va.css';
import '../../css/e/e1-21wt_n.css';
import '../../css/k/kcy9zk7cq.css';
import '../../css/q/qj6t36bdj.css';
import '../../css/p/pb_hvyb8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ouqdgxbiw"/><path class="s-51srb8g"/><path class="jf_jxl9ge"/><path class="zs2gk_6va"/><path class="e1-21wt_n"/><path class="kcy9zk7cq"/><path class="qj6t36bdj"/><path class="pb_hvyb8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bot-off-duotone"} {...others} />);
}

export default Component;
