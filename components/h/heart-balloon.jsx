import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dwfpz0bss.css';
import '../../css/u/uuf1e8bop.css';
import '../../css/q/qhxnsrv0i.css';
import '../../css/t/tjm9wzbwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="dwfpz0bss wm-shadow"/><path class="uuf1e8bop wm-shadow"/><path class="qhxnsrv0i"/><path class="tjm9wzbwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:heart-balloon"} {...others} />);
}

export default Component;
