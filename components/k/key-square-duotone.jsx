import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/v/vqkrasbng.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/p/prxsykyzi.css';
import '../../css/r/r_dbokboo.css';
import '../../css/g/g5xmgab1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="vqkrasbng"/></g><path class="g7faa2bnd"/><path class="prxsykyzi"/><path class="r_dbokboo"/><path class="g5xmgab1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:key-square-duotone"} {...others} />);
}

export default Component;
