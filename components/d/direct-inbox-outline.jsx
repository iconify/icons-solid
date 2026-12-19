import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k709ffgdo.css';
import '../../css/x/xt3b8dlnv.css';
import '../../css/b/bjyvkbolj.css';
import '../../css/b/bw4611n2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k709ffgdo"/><path class="xt3b8dlnv"/><path class="bjyvkbolj"/><path class="bw4611n2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-inbox-outline"} {...others} />);
}

export default Component;
