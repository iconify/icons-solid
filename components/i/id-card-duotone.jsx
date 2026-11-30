import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/e/es878sbwz.css';
import '../../css/q/q9g4znezg.css';
import '../../css/s/s2ajcebjn.css';
import '../../css/x/xdloacchw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="es878sbwz"/><path class="q9g4znezg"/><path class="s2ajcebjn"/><path class="xdloacchw"/><path class="zict2q9lv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:id-card-duotone"} {...others} />);
}

export default Component;
