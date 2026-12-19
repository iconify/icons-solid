import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p4dshbd-t.css';
import '../../css/l/lns2ezb_h.css';
import '../../css/l/lkli-dbel.css';
import '../../css/w/wac5fmx9p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="p4dshbd-t"/><path class="lns2ezb_h"/><path class="lkli-dbel"/><path class="wac5fmx9p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-3-broken"} {...others} />);
}

export default Component;
