import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g56tfebny.css';
import '../../css/n/nse2gjbxc.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/z/zgwsazbxd.css';
import '../../css/f/fv2zznbku.css';
import '../../css/c/cbwbj-h1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g56tfebny"/><path class="nse2gjbxc"/><path class="nlfqqub6j"/></g><path class="zgwsazbxd"/><path class="fv2zznbku"/><path class="cbwbj-h1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-duotone"} {...others} />);
}

export default Component;
