import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/m/mj7cy_vgr.css';
import '../../css/e/emfob5byl.css';
import '../../css/h/hem7a_bhx.css';
import '../../css/q/qkg3rqzqg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="mj7cy_vgr"/><path class="emfob5byl"/><path class="hem7a_bhx"/><path class="qkg3rqzqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:power-bank"} {...others} />);
}

export default Component;
