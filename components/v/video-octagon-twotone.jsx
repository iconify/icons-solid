import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxgt72b1w.css';
import '../../css/w/wyf8r0b_o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fxgt72b1w"/><path class="wyf8r0b_o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-octagon-twotone"} {...others} />);
}

export default Component;
