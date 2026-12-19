import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j74xz2bhl.css';
import '../../css/r/rdbxxt_1a.css';
import '../../css/j/j_9wwpidj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j74xz2bhl"/><path class="rdbxxt_1a"/><path class="j_9wwpidj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-bulk"} {...others} />);
}

export default Component;
