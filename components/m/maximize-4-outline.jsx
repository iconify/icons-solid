import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vxfqw_oqb.css';
import '../../css/t/thq0ubbqn.css';
import '../../css/q/qlpi_wb1l.css';
import '../../css/a/anmz0cbiy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vxfqw_oqb"/><path class="thq0ubbqn"/><path class="qlpi_wb1l"/><path class="anmz0cbiy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-4-outline"} {...others} />);
}

export default Component;
