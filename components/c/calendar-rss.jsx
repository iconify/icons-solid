import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kd7xrmlrf.css';
import '../../css/o/ocks9_boq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kd7xrmlrf"/><path class="ocks9_boq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:calendar-rss"} {...others} />);
}

export default Component;
