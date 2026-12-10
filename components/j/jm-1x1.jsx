import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i231l3b7a.css';
import '../../css/u/u4mnntbve.css';
import '../../css/j/j_4m4bbub.css';
import '../../css/e/eayk_txww.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="d2kvgvbvc"><path class="i231l3b7a"/><path class="u4mnntbve"/><path class="j_4m4bbub"/><path class="eayk_txww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jm-1x1"} {...others} />);
}

export default Component;
