import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ix5l3qa3s.css';
import '../../css/x/xt9dvtb_a.css';
import '../../css/m/mqyi26bkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ix5l3qa3s"/><path class="xt9dvtb_a"/><path class="mqyi26bkx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-2-outline"} {...others} />);
}

export default Component;
