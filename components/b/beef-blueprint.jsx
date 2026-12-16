import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hd-f-vycl.css';
import '../../css/g/g1zwcz88r.css';
import '../../css/b/b-vk6_0zd.css';
import '../../css/r/rts163b5z.css';
import '../../css/m/mb2o36ahc.css';
import '../../css/n/n4v4mhq7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hd-f-vycl wm-deco"/><path class="g1zwcz88r wm-deco"/><path class="b-vk6_0zd wm-k"/><path class="rts163b5z wm-a"/><path class="mb2o36ahc wm-a"/><path class="n4v4mhq7c wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:beef-blueprint"} {...others} />);
}

export default Component;
