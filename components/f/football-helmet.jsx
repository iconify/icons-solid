import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/voj3vccjs.css';
import '../../css/j/j4zfy2s7o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="voj3vccjs"/><path class="j4zfy2s7o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:football-helmet"} {...others} />);
}

export default Component;
