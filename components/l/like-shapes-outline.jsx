import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zjodpxgqc.css';
import '../../css/u/uu9_n5l2y.css';
import '../../css/l/lstamub7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zjodpxgqc"/><path class="uu9_n5l2y"/><path class="lstamub7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-shapes-outline"} {...others} />);
}

export default Component;
