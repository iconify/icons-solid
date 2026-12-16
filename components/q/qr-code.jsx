import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rpljzbkci.css';
import '../../css/d/d1r58nbix.css';
import '../../css/m/mylhcvbyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="rpljzbkci wm-shadow"/><path class="d1r58nbix wm-shadow"/><path class="mylhcvbyp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:qr-code"} {...others} />);
}

export default Component;
