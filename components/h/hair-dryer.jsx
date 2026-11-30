import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p5batsdru.css';
import '../../css/l/l59a3fbcp.css';
import '../../css/k/ky3-w1blj.css';
import '../../css/z/zgl3iikrg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="p5batsdru"/><path class="l59a3fbcp"/><path class="ky3-w1blj"/><path class="zgl3iikrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hair-dryer"} {...others} />);
}

export default Component;
