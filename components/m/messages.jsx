import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/r/rvpszrbxv.css';
import '../../css/f/faoz11kym.css';
import '../../css/m/mxye19r6y.css';
import '../../css/e/e-79oyvzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="rvpszrbxv"/><path class="faoz11kym"/><path class="mxye19r6y"/><path class="e-79oyvzt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:messages"} {...others} />);
}

export default Component;
