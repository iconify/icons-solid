import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wx_pnib3k.css';
import '../../css/e/eul735bfe.css';
import '../../css/m/mrm01dj9s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wx_pnib3k"/><path class="eul735bfe"/><path class="mrm01dj9s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-edit-outline"} {...others} />);
}

export default Component;
