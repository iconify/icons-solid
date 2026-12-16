import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z-p4xpjxd.css';
import '../../css/n/nyam_ybqn.css';
import '../../css/m/ma2rip2nf.css';
import '../../css/t/t2_ukgbfx.css';
import '../../css/k/ks_sv_boa.css';
import '../../css/k/kju50bcan.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow z-p4xpjxd"/><path class="nyam_ybqn wm-shadow"/><path class="ma2rip2nf"/><path class="t2_ukgbfx"/><path class="ks_sv_boa"/><path class="kju50bcan wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:printer-check"} {...others} />);
}

export default Component;
