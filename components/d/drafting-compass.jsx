import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nnx9ohbib.css';
import '../../css/c/ciklv7yqv.css';
import '../../css/y/y16elubwl.css';
import '../../css/c/cgibg0e1d.css';
import '../../css/u/uq65xg5_g.css';
import '../../css/m/mrc37yo3j.css';
import '../../css/c/cipeyebee.css';
import '../../css/u/uzl1i6bnt.css';
import '../../css/r/r81jl-brc.css';
import '../../css/q/qcpdfpsrn.css';
import '../../css/v/vy76b_73k.css';
import '../../css/o/ovwt11b_a.css';
import '../../css/c/cem4z5a-g.css';
import '../../css/d/dx4q6-bbn.css';
import '../../css/x/x1z034ygm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nnx9ohbib wm-shadow"/><path class="ciklv7yqv wm-a"/><path class="wm-a y16elubwl"/><path class="cgibg0e1d wm-a"/><path class="uq65xg5_g wm-a"/><path class="mrc37yo3j wm-a"/><path class="cipeyebee wm-a"/><path class="uzl1i6bnt wm-k"/><path class="r81jl-brc wm-k"/><path class="qcpdfpsrn wm-k"/><path class="vy76b_73k wm-k"/><path class="ovwt11b_a wm-shine"/><path class="cem4z5a-g wm-k"/><path class="dx4q6-bbn wm-k"/><path class="wm-k x1z034ygm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:drafting-compass"} {...others} />);
}

export default Component;
