import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/km9opmmlp.css';
import '../../css/d/d2s-_3btm.css';
import '../../css/s/s1c_z7b8c.css';
import '../../css/m/m748bbcjd.css';
import '../../css/q/qcaa1bb_b.css';
import '../../css/b/b72_vxe_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="km9opmmlp wm-deco"/><path class="d2s-_3btm wm-deco"/><path class="s1c_z7b8c wm-k"/><path class="m748bbcjd wm-a"/><path class="qcaa1bb_b wm-k"/><path class="b72_vxe_v wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:list-start-blueprint"} {...others} />);
}

export default Component;
