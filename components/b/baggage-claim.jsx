import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/p4o5d3b7b.css';
import '../../css/w/w2i-5sb7i.css';
import '../../css/a/ahgvsli-c.css';
import '../../css/w/wtzxdq1gu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="p4o5d3b7b wm-k"/><path class="w2i-5sb7i wm-a"/><path class="ahgvsli-c"/><path class="wtzxdq1gu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:baggage-claim"} {...others} />);
}

export default Component;
