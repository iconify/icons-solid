import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yt5a-vfyk.css';
import '../../css/r/rukuhxbsy.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yt5a-vfyk"/><path class="rukuhxbsy"/><path class="m5izxujgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:frame-broken"} {...others} />);
}

export default Component;
