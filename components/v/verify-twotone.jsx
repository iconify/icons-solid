import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lflihcwkf.css';
import '../../css/u/us1ykq8yf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lflihcwkf"/><path class="us1ykq8yf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:verify-twotone"} {...others} />);
}

export default Component;
