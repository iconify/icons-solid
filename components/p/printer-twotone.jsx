import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w_jtswp7y.css';
import '../../css/h/hcwic-c3e.css';
import '../../css/k/kujoyrb6c.css';
import '../../css/g/gk4sp-eco.css';
import '../../css/e/e36t55bwg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="w_jtswp7y"/><path class="hcwic-c3e"/><path class="kujoyrb6c"/><path class="gk4sp-eco"/><path class="e36t55bwg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-twotone"} {...others} />);
}

export default Component;
