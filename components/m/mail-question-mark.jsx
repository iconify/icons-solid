import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zntzd-bxe.css';
import '../../css/k/kyms2ckrn.css';
import '../../css/k/ky6gepblh.css';
import '../../css/v/vm3wgtb-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zntzd-bxe"/><path class="kyms2ckrn"/><path class="ky6gepblh"/><path class="vm3wgtb-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-question-mark"} {...others} />);
}

export default Component;
