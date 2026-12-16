import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/ja9_lkbbd.css';
import '../../css/e/evvdehb_j.css';
import '../../css/n/nv6_sqbcu.css';
import '../../css/e/e98w4gr-a.css';
import '../../css/x/x2yk6ob6u.css';
import '../../css/k/k452el83u.css';
import '../../css/j/j4y3n602q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ja9_lkbbd wm-shadow"/><path class="evvdehb_j"/><path class="nv6_sqbcu"/><path class="e98w4gr-a"/><path class="wm-a x2yk6ob6u"/><path class="k452el83u"/><path class="j4y3n602q wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:dental-chair"} {...others} />);
}

export default Component;
