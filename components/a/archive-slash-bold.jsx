import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kvqp2_bqx.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/r/rombs9hqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kvqp2_bqx"/><path class="q-l93-bwv"/><path class="rombs9hqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-slash-bold"} {...others} />);
}

export default Component;
