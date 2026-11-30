import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/w/w6_tlja0w.css';
import '../../css/u/uu4q41bkv.css';
import '../../css/q/q8kbvlgcv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="w6_tlja0w"/><path class="uu4q41bkv"/><path class="q8kbvlgcv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-down-enter-duotone"} {...others} />);
}

export default Component;
