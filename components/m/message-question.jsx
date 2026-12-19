import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzahrzbxa.css';
import '../../css/i/ii8-3abvi.css';
import '../../css/u/ujkabkbln.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lzahrzbxa"/><path class="ii8-3abvi"/><path class="ujkabkbln"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-question"} {...others} />);
}

export default Component;
