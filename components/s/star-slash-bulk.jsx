import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w4oa563aj.css';
import '../../css/n/nf4gb9vav.css';
import '../../css/s/syvq9ibwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w4oa563aj"/><path class="nf4gb9vav"/><path class="syvq9ibwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-slash-bulk"} {...others} />);
}

export default Component;
