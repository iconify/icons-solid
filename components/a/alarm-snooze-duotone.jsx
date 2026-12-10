import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agvdw7b_k.css';
import '../../css/h/h9_h4vb5u.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="agvdw7b_k"/><path class="h9_h4vb5u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:alarm-snooze-duotone"} {...others} />);
}

export default Component;
