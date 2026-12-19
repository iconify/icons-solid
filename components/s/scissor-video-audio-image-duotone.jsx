import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/l/l1n1m8b4o.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/r/riz43ibed.css';
import '../../css/l/ls4dyobpm.css';
import '../../css/n/n9bc5bb2q.css';
import '../../css/h/hh5_qgx2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="l1n1m8b4o"/></g><path class="g7faa2bnd"/><path class="riz43ibed"/><path class="ls4dyobpm"/><path class="n9bc5bb2q"/><path class="hh5_qgx2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-video-audio-image-duotone"} {...others} />);
}

export default Component;
