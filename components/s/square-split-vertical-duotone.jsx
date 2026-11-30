import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ilxcqcxgf.css';
import '../../css/q/qz1_-s3th.css';
import '../../css/r/rxidnkb6w.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/z/ztp2y71qy.css';
import '../../css/l/l5gxio2dt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ilxcqcxgf"/><path class="qz1_-s3th"/><path class="rxidnkb6w"/><path class="x26a8iq1c"/><path class="ztp2y71qy"/><path class="l5gxio2dt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-split-vertical-duotone"} {...others} />);
}

export default Component;
