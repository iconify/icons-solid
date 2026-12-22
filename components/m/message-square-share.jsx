import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g_x9biq1v.css';
import '../../css/c/c-wgbjt8k.css';
import '../../css/d/dpj56bcej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="g_x9biq1v"/><path class="c-wgbjt8k"/><path class="dpj56bcej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-share"} {...others} />);
}

export default Component;
