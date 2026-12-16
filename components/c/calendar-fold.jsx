import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f2qe6g3yo.css';
import '../../css/d/dc0r5295c.css';
import '../../css/x/xm7p5tb5d.css';
import '../../css/e/e7cyd2b4l.css';
import '../../css/k/kggk0-bbt.css';
import '../../css/h/hoz8f6bdb.css';
import '../../css/k/kl5nm7blo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="f2qe6g3yo wm-k"/><path class="dc0r5295c wm-k"/><path class="wm-k xm7p5tb5d"/><path class="e7cyd2b4l wm-k"/><path class="kggk0-bbt wm-shine"/><path class="hoz8f6bdb wm-k"/><path class="kl5nm7blo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:calendar-fold"} {...others} />);
}

export default Component;
