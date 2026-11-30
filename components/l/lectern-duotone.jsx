import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ipavu7q9m.css';
import '../../css/v/vvqqpu1ta.css';
import '../../css/l/lljczpmgc.css';
import '../../css/n/niumdbq7j.css';
import '../../css/i/i7ymvngtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ipavu7q9m"/><path class="vvqqpu1ta"/><path class="lljczpmgc"/><path class="niumdbq7j"/><path class="i7ymvngtr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lectern-duotone"} {...others} />);
}

export default Component;
