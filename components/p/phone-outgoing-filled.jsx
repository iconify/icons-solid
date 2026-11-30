import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/azf3nmb6f.css';
import '../../css/m/mja955j-z.css';
import '../../css/l/le5vwu19b.css';
import '../../css/a/abdph3bwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="azf3nmb6f"/><path class="mja955j-z"/><path class="le5vwu19b"/><path class="abdph3bwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-outgoing-filled"} {...others} />);
}

export default Component;
