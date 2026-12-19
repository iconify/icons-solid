import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dfukdpbpw.css';
import '../../css/u/ul7pxmdmc.css';
import '../../css/r/r_pm25b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dfukdpbpw"/><path class="ul7pxmdmc"/><path class="r_pm25b0m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:js-broken"} {...others} />);
}

export default Component;
