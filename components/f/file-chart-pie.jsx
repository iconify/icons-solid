import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ah1iiubfc.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/m/m2asvlk0h.css';
import '../../css/r/rzb8izb8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ah1iiubfc"/><path class="boz1ay-3b"/><path class="m2asvlk0h"/><path class="rzb8izb8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-chart-pie"} {...others} />);
}

export default Component;
