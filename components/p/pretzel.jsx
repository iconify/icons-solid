import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wf0sd5tkq.css';
import '../../css/o/ob__cf3-f.css';
import '../../css/k/kphivm8wt.css';
import '../../css/w/whex29bek.css';
import '../../css/u/uohmvhbkg.css';
import '../../css/i/iau068xyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wf0sd5tkq wm-shadow"/><path class="ob__cf3-f"/><path class="kphivm8wt"/><path class="whex29bek"/><path class="uohmvhbkg"/><path class="iau068xyh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:pretzel"} {...others} />);
}

export default Component;
