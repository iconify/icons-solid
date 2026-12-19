import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x4edmvb7u.css';
import '../../css/o/oonj60y0n.css';
import '../../css/u/uf493bcke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x4edmvb7u"/><path class="oonj60y0n"/><path class="uf493bcke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-arrow-bulk"} {...others} />);
}

export default Component;
