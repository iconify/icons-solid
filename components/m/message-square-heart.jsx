import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fl6rzhb0i.css';
import '../../css/s/sy7zizbes.css';
import '../../css/f/fq58avu5u.css';
import '../../css/c/cv6oon_iy.css';
import '../../css/e/e4h-71bkh.css';
import '../../css/j/j9txnhbgm.css';
import '../../css/b/bc1j2kr2w.css';
import '../../css/x/xisui0bdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fl6rzhb0i wm-k"/><path class="sy7zizbes wm-k"/><path class="fq58avu5u wm-k"/><path class="cv6oon_iy wm-k"/><path class="e4h-71bkh wm-shine"/><path class="j9txnhbgm wm-a"/><path class="bc1j2kr2w wm-a"/><path class="wm-a xisui0bdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:message-square-heart"} {...others} />);
}

export default Component;
