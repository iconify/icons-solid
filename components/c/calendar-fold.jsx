import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/im5l30bgr.css';
import '../../css/b/bwjjbc3ax.css';
import '../../css/l/lww4gibow.css';
import '../../css/h/hnvsttqvd.css';
import '../../css/b/b91nm2d8q.css';
import '../../css/k/k9ai37b3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="im5l30bgr wm-shadow"/><path class="bwjjbc3ax"/><path class="lww4gibow"/><path class="hnvsttqvd"/><path class="b91nm2d8q"/><path class="k9ai37b3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:calendar-fold"} {...others} />);
}

export default Component;
