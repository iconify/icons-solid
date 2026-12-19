import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsgiclbbz.css';
import '../../css/y/y0pvo6ebn.css';
import '../../css/w/wppzehban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dsgiclbbz"/><path class="y0pvo6ebn"/><path class="wppzehban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-text-twotone"} {...others} />);
}

export default Component;
