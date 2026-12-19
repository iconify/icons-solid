import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ur8eqnrlv.css';
import '../../css/z/zr7_3cbhf.css';
import '../../css/a/apbmuxbju.css';
import '../../css/r/rjvs7abbm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ur8eqnrlv"/><path clip-rule="evenodd" class="zr7_3cbhf"/><path clip-rule="evenodd" class="apbmuxbju"/><path clip-rule="evenodd" class="rjvs7abbm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-square-bulk"} {...others} />);
}

export default Component;
