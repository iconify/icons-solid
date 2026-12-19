import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e93yn946i.css';
import '../../css/v/vuq7isbbf.css';
import '../../css/p/p4dnzpbmh.css';
import '../../css/a/ama8mzbrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e93yn946i"/><path class="vuq7isbbf"/><path class="p4dnzpbmh"/><path class="ama8mzbrv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:close-square-broken"} {...others} />);
}

export default Component;
