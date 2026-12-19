import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e51fhlm0r.css';
import '../../css/n/n3-lgzbsp.css';
import '../../css/n/nhrvz8b-n.css';
import '../../css/x/x2l3d1bnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e51fhlm0r"/><path class="n3-lgzbsp"/><path class="nhrvz8b-n"/><path class="x2l3d1bnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:educare-ekt-bold"} {...others} />);
}

export default Component;
