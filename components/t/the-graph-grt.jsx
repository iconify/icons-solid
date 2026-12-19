import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/r5ccaov6p.css';
import '../../css/p/pymj5kb1p.css';
import '../../css/j/jrai67aqg.css';
import '../../css/p/pq964u23a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="r5ccaov6p"/><path class="pymj5kb1p"/><path class="jrai67aqg"/><path class="pq964u23a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:the-graph-grt"} {...others} />);
}

export default Component;
