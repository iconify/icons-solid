import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/gq1y7ntjj.css';
import '../../css/y/y7lqq9b1t.css';
import '../../css/p/puruhlb0h.css';
import '../../css/d/d_jo8xl8s.css';
import '../../css/d/dm44n_nzn.css';
import '../../css/z/z4778dbom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="gq1y7ntjj wm-deco"/><path class="wm-deco y7lqq9b1t"/><path class="puruhlb0h wm-deco"/><path class="d_jo8xl8s wm-k"/><path class="dm44n_nzn wm-a"/><path class="wm-a z4778dbom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:leafy-green-blueprint"} {...others} />);
}

export default Component;
