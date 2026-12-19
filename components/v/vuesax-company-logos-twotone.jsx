import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lt4oc8n2q.css';
import '../../css/o/oe67o8bzq.css';
import '../../css/h/h14_5bc1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="lt4oc8n2q"/><path class="oe67o8bzq"/><path class="h14_5bc1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-company-logos-twotone"} {...others} />);
}

export default Component;
