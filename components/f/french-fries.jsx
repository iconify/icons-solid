import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/ny-xng3hm.css';
import '../../css/e/e8abbo86j.css';
import '../../css/a/akl3ck8rk.css';
import '../../css/q/qob5y2bin.css';
import '../../css/y/y7yapnbec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ny-xng3hm wm-shadow"/><path class="e8abbo86j"/><path class="akl3ck8rk"/><path class="qob5y2bin"/><path class="y7yapnbec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:french-fries"} {...others} />);
}

export default Component;
