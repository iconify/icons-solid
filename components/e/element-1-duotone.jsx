import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fh4lmqtdw.css';
import '../../css/q/qtqmdyb1i.css';
import '../../css/p/pgw4pue5u.css';
import '../../css/c/csu25ibol.css';
import '../../css/c/crx4eabkj.css';
import '../../css/v/vqol6tbxl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fh4lmqtdw"/><path class="qtqmdyb1i"/><path class="pgw4pue5u"/></g><path class="csu25ibol"/><path class="crx4eabkj"/><path class="vqol6tbxl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-1-duotone"} {...others} />);
}

export default Component;
