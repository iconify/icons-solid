import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/r/ryfcgmbhz.css';
import '../../css/c/cbju2bbqf.css';
import '../../css/j/jtvpqy0bd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="ryfcgmbhz"/><path class="cbju2bbqf"/><path class="jtvpqy0bd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:dashboard-square-edit"} {...others} />);
}

export default Component;
