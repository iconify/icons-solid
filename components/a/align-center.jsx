import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e-h-2cbmo.css';
import '../../css/m/mikvakb7y.css';
import '../../css/p/pttxlpl_t.css';
import '../../css/t/t7fljmyoe.css';
import '../../css/b/b8h41cc4k.css';
import '../../css/f/fn-49l-jn.css';
import '../../css/r/r3igp-b8v.css';
import '../../css/c/cxs8kibpl.css';
import '../../css/x/xgo-wrbbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e-h-2cbmo wm-shadow"/><path class="mikvakb7y wm-k"/><path class="pttxlpl_t wm-k"/><path class="t7fljmyoe wm-k"/><path class="b8h41cc4k wm-k"/><path class="fn-49l-jn wm-k"/><path class="r3igp-b8v wm-k"/><path class="cxs8kibpl wm-k"/><path class="wm-k xgo-wrbbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-gothic:align-center"} {...others} />);
}

export default Component;
