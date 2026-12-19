import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzahrzbxa.css';
import '../../css/e/esfacik5x.css';
import '../../css/w/ww86cw0zg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lzahrzbxa"/><path class="esfacik5x"/><path class="ww86cw0zg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-question-twotone"} {...others} />);
}

export default Component;
