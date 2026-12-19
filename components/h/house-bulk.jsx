import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/t/ttdpxibyx.css';
import '../../css/g/g6ufl2-es.css';
import '../../css/c/c_cvvu0vo.css';
import '../../css/c/cs6_dfbed.css';
import '../../css/a/a4v-o5b7h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="ttdpxibyx"/><path class="g6ufl2-es"/><path class="c_cvvu0vo"/><path class="cs6_dfbed"/><path class="a4v-o5b7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-bulk"} {...others} />);
}

export default Component;
