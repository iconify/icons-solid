import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/jmh0i41ok.css';
import '../../css/s/s4h5wnbmr.css';
import '../../css/s/s2pd7cbsn.css';
import '../../css/o/oa1i_qboa.css';
import '../../css/d/d1508ub6q.css';
import '../../css/h/hbjf2yb8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="jmh0i41ok wm-deco"/><path class="s4h5wnbmr wm-k"/><circle class="s2pd7cbsn wm-k"/><circle class="oa1i_qboa wm-k"/><circle class="d1508ub6q wm-k"/><path class="hbjf2yb8i wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:wreath-blueprint"} {...others} />);
}

export default Component;
