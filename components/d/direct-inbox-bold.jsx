import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/g/geugj_h2x.css';
import '../../css/p/pbiw2nbdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fqfo3z1lb"/><path class="geugj_h2x"/><path class="pbiw2nbdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-inbox-bold"} {...others} />);
}

export default Component;
