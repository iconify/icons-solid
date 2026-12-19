import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyu7wbb9p.css';
import '../../css/m/m00_hwyer.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tyu7wbb9p"/><path class="m00_hwyer"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magic-star-broken"} {...others} />);
}

export default Component;
