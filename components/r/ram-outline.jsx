import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lmrk_mbpc.css';
import '../../css/t/t3pqq8bxf.css';
import '../../css/s/s06rdfphz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lmrk_mbpc"/><path class="t3pqq8bxf"/><path class="s06rdfphz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ram-outline"} {...others} />);
}

export default Component;
