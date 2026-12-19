import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i42k-zjml.css';
import '../../css/k/kvqp2_bqx.css';
import '../../css/q/q-l93-bwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i42k-zjml"/><path class="kvqp2_bqx"/><path class="q-l93-bwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-slash-bulk"} {...others} />);
}

export default Component;
