import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oqdxdpjwb.css';
import '../../css/o/onnztyb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oqdxdpjwb"/><path class="onnztyb1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:stop-hexagon"} {...others} />);
}

export default Component;
