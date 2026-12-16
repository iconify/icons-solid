import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oa_n4uwyi.css';
import '../../css/v/v1c-r9b3x.css';
import '../../css/e/euobswnfa.css';
import '../../css/c/cpoev7b9e.css';
import '../../css/v/vd58isbak.css';
import '../../css/f/fxoq00i7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oa_n4uwyi wm-k"/><path class="v1c-r9b3x wm-deco"/><path class="euobswnfa wm-k"/><path class="cpoev7b9e wm-k"/><path class="vd58isbak wm-shadow"/><path class="fxoq00i7q wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:file-box"} {...others} />);
}

export default Component;
