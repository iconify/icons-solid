import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v4-dw5ufe.css';
import '../../css/o/oan05onrx.css';
import '../../css/p/pga1afcvr.css';
import '../../css/b/bx-ww1umi.css';
import '../../css/i/isoby0b1i.css';
import '../../css/d/du7pejb8j.css';
import '../../css/c/ce1q8myeu.css';
import '../../css/s/s7ia1bctb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v4-dw5ufe wm-a"/><path class="oan05onrx wm-a"/><path class="pga1afcvr wm-k"/><path class="bx-ww1umi wm-a"/><path class="isoby0b1i wm-a"/><path class="du7pejb8j wm-k"/><circle class="ce1q8myeu wm-a"/><path class="s7ia1bctb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ice-cream-bowl-duo"} {...others} />);
}

export default Component;
