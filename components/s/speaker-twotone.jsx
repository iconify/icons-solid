import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zsmtm9bgp.css';
import '../../css/y/y06lwpm3j.css';
import '../../css/r/rtfqiobej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="zsmtm9bgp"/><path class="y06lwpm3j"/><path class="rtfqiobej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speaker-twotone"} {...others} />);
}

export default Component;
