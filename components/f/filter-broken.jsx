import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kg73_sb_p.css';
import '../../css/z/z4qvzi56g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="kg73_sb_p"/><path class="z4qvzi56g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-broken"} {...others} />);
}

export default Component;
