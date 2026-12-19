import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uwu6t5des.css';
import '../../css/u/u4fktubbc.css';
import '../../css/f/fqfo3z1lb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uwu6t5des"/><path class="u4fktubbc"/><path class="fqfo3z1lb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-send-bulk"} {...others} />);
}

export default Component;
