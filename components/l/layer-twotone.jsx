import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t6-fhobti.css';
import '../../css/m/m54536--r.css';
import '../../css/x/xg24xabfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t6-fhobti"/><path class="m54536--r"/><path class="xg24xabfb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:layer-twotone"} {...others} />);
}

export default Component;
