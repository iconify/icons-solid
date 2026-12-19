import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/seg7yc65s.css';
import '../../css/q/qe52oqslc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="seg7yc65s"/><path class="qe52oqslc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-square-down-broken"} {...others} />);
}

export default Component;
