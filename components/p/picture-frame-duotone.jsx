import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/s/smv_jcc8k.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/j/jkrvnmp_j.css';
import '../../css/f/fvnh76buc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="smv_jcc8k"/></g><path class="g7faa2bnd"/><path class="jkrvnmp_j"/><path class="fvnh76buc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:picture-frame-duotone"} {...others} />);
}

export default Component;
