import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/x49616e_a.css';
import '../../css/d/d56_z8o7w.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/d8vkvfvxh.css';
import '../../css/a/arc26sp0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="x49616e_a"/><path class="d56_z8o7w"/><g class="n52mgrb1s"><path class="d8vkvfvxh"/><path class="arc26sp0g"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-twotone"} {...others} />);
}

export default Component;
