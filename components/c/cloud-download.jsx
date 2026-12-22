import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/exw_z4bny.css';
import '../../css/z/z2jcdhbuj.css';
import '../../css/t/tei3febgn.css';
import '../../css/i/iq3gxnxpg.css';
import '../../css/a/ax4g4glgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="exw_z4bny"/><path class="z2jcdhbuj"/><path class="tei3febgn"/><path class="iq3gxnxpg"/><path class="ax4g4glgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-download"} {...others} />);
}

export default Component;
