import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i1e_9ab9h.css';
import '../../css/l/ltkxbub7s.css';
import '../../css/r/rwi4dnecq.css';
import '../../css/x/xhe-20y9k.css';
import '../../css/h/hs3oa0bxc.css';
import '../../css/g/gfn_nac2s.css';
import '../../css/u/u-pl_cc9h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i1e_9ab9h wm-shadow"/><path class="ltkxbub7s wm-k"/><path class="rwi4dnecq wm-k"/><path class="wm-k xhe-20y9k"/><path class="hs3oa0bxc wm-k"/><path class="gfn_nac2s wm-shine"/><path class="u-pl_cc9h wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:scan-qr-code"} {...others} />);
}

export default Component;
