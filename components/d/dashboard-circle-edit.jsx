import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/n/n5o_87b8z.css';
import '../../css/v/va1br4_gb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="n5o_87b8z"/><path class="va1br4_gb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:dashboard-circle-edit"} {...others} />);
}

export default Component;
