import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eez5h0bai.css';
import '../../css/h/hyzzbccrk.css';
import '../../css/w/wngatjbnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="eez5h0bai"/><path class="hyzzbccrk"/><path class="wngatjbnp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-reply"} {...others} />);
}

export default Component;
