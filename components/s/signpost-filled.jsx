import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dle7zgsip.css';
import '../../css/t/tgxfi117d.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/y/yazo7scbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dle7zgsip"/><path class="tgxfi117d"/><path class="e7fjltb5i"/><path class="yazo7scbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:signpost-filled"} {...others} />);
}

export default Component;
