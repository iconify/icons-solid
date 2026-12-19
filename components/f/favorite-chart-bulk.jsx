import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e69xxeidc.css';
import '../../css/c/c7dyvgcfl.css';
import '../../css/w/wef09x2se.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e69xxeidc"/><path class="c7dyvgcfl"/><path clip-rule="evenodd" class="wef09x2se"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:favorite-chart-bulk"} {...others} />);
}

export default Component;
