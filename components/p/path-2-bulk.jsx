import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bcor9nb5n.css';
import '../../css/k/ks9qpcccz.css';
import '../../css/u/uq9wtxb6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bcor9nb5n"/><path class="ks9qpcccz"/><path class="uq9wtxb6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:path-2-bulk"} {...others} />);
}

export default Component;
