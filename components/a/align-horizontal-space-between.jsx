import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xhifefboz.css';
import '../../css/p/psk23pi3k.css';
import '../../css/b/bvd1wg0nb.css';
import '../../css/x/xboyhpbsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xhifefboz"/><path class="psk23pi3k"/><path class="bvd1wg0nb"/><path class="xboyhpbsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-horizontal-space-between"} {...others} />);
}

export default Component;
