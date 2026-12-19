import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwktwlw-z.css';
import '../../css/v/vq2o2pbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rwktwlw-z"/><path class="vq2o2pbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-2-broken"} {...others} />);
}

export default Component;
