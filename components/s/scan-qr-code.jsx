import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q92k4ubht.css';
import '../../css/t/tlrdaebgt.css';
import '../../css/a/ambwt0pbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="q92k4ubht wm-shadow"/><path class="tlrdaebgt wm-shadow"/><path class="ambwt0pbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:scan-qr-code"} {...others} />);
}

export default Component;
