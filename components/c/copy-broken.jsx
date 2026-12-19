import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gahxb9xfu.css';
import '../../css/y/y7_gd5afv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gahxb9xfu"/><path class="y7_gd5afv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-broken"} {...others} />);
}

export default Component;
