import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sb9wfib-i.css';
import '../../css/g/gocpwuibs.css';
import '../../css/a/aqufngb-w.css';
import '../../css/f/flvjb4byi.css';
import '../../css/c/ce4_fwbku.css';
import '../../css/e/epzw6wx-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sb9wfib-i"/><path class="gocpwuibs wm-a"/><path class="aqufngb-w wm-s"/><path class="flvjb4byi wm-a"/><path class="ce4_fwbku"/><path class="epzw6wx-e wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:printer-check-duo"} {...others} />);
}

export default Component;
