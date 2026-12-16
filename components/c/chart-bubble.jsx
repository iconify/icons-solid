import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bxze12v4o.css';
import '../../css/m/muv4v3beb.css';
import '../../css/r/rajxuovkf.css';
import '../../css/y/yi0licr8b.css';
import '../../css/m/mldxuzbqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="bxze12v4o wm-shadow"/><path class="muv4v3beb"/><path class="rajxuovkf"/><path class="yi0licr8b"/><path class="mldxuzbqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:chart-bubble"} {...others} />);
}

export default Component;
