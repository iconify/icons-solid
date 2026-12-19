import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cir84wb_f.css';
import '../../css/l/llcddxb8h.css';
import '../../css/u/urv8rrysa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cir84wb_f"/><path class="llcddxb8h"/><path class="urv8rrysa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-slash-outline"} {...others} />);
}

export default Component;
