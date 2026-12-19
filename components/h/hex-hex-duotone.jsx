import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cwiscjb4i.css';
import '../../css/t/txvzdv1jj.css';
import '../../css/j/jfotr4bzv.css';
import '../../css/c/cox12rbid.css';
import '../../css/a/aj3mz2brz.css';
import '../../css/n/n0zfnn7gw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cwiscjb4i"/><path class="txvzdv1jj"/><path class="jfotr4bzv"/></g><path class="cox12rbid"/><path class="aj3mz2brz"/><path class="n0zfnn7gw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hex-hex-duotone"} {...others} />);
}

export default Component;
