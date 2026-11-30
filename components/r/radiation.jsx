import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gv8koqs_p.css';
import '../../css/j/j_u_be4po.css';
import '../../css/s/so1yzo62y.css';
import '../../css/a/a2bssgbwd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gv8koqs_p"/><path class="j_u_be4po"/><path class="so1yzo62y"/><path class="a2bssgbwd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radiation"} {...others} />);
}

export default Component;
