import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z22r_qr6m.css';
import '../../css/e/excxppb7v.css';
import '../../css/l/lr-ejzbhb.css';
import '../../css/y/y4ywav-ng.css';
import '../../css/y/yxu8mubiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow z22r_qr6m"/><path class="excxppb7v wm-shadow"/><path class="lr-ejzbhb"/><path class="y4ywav-ng"/><path class="yxu8mubiq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:gift-stack"} {...others} />);
}

export default Component;
