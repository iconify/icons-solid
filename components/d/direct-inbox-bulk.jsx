import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ne63mnbwr.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/v/v5eydpbjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ne63mnbwr"/><path class="fqfo3z1lb"/><path class="v5eydpbjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-inbox-bulk"} {...others} />);
}

export default Component;
