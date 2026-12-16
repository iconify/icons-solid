import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/s/s2d5uofio.css';
import '../../css/y/y4tivsbmd.css';
import '../../css/q/qj61hcbfh.css';
import '../../css/e/et_244bcb.css';
import '../../css/v/vpncqniqt.css';
import '../../css/k/kti094bym.css';
import '../../css/i/ibo1wvbjg.css';
import '../../css/q/qq_mdbfuk.css';
import '../../css/a/a8m1ksahr.css';
import '../../css/j/j5ef09q6j.css';
import '../../css/r/rbm-y_b4a.css';
import '../../css/y/yec6_vbnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGR4yYfc4N" x1="7" x2="13" y1="6.75" y2="18.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="s2d5uofio wm-k"/><path class="wm-k y4tivsbmd"/><path class="qj61hcbfh wm-shine"/><circle class="et_244bcb wm-k"/><circle class="vpncqniqt wm-k"/><circle class="kti094bym wm-k"/><circle class="ibo1wvbjg wm-k"/><path class="qq_mdbfuk wm-k"/><path fill="url(#SVGR4yYfc4N)" class="a8m1ksahr wm-k"/><path class="j5ef09q6j wm-shine"/><path class="rbm-y_b4a wm-a"/><path class="wm-a yec6_vbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:snail"} {...others} />);
}

export default Component;
