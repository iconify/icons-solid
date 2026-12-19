import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n_lcdubxb.css';
import '../../css/l/lgyen-bjj.css';
import '../../css/c/cpe3uybix.css';
import '../../css/l/l-qgf5xia.css';
import '../../css/e/efx-wwgwn.css';
import '../../css/r/rod6u_z9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n_lcdubxb"/><path class="lgyen-bjj"/><path class="cpe3uybix"/></g><path class="l-qgf5xia"/><path class="efx-wwgwn"/><path class="rod6u_z9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-duotone"} {...others} />);
}

export default Component;
