import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/job00ccqh.css';
import '../../css/x/xwsyw57-n.css';
import '../../css/d/dl3llzfet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="job00ccqh"/><path class="xwsyw57-n"/><path class="dl3llzfet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:canoe"} {...others} />);
}

export default Component;
