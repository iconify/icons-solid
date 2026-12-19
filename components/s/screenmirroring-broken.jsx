import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/v/vd50qd1jd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="vd50qd1jd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:screenmirroring-broken"} {...others} />);
}

export default Component;
