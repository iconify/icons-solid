import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zppevnbvv.css';
import '../../css/u/ue5t4bb4b.css';
import '../../css/e/eivdrjb0b.css';
import '../../css/v/vm3wgtb-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zppevnbvv"/><path class="ue5t4bb4b"/><path class="eivdrjb0b"/><path class="vm3wgtb-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-warning"} {...others} />);
}

export default Component;
