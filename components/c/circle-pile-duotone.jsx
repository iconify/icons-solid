import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/s2r-2tlnx.css';
import '../../css/l/l2xogla2k.css';
import '../../css/f/fpv7y5b4w.css';
import '../../css/d/dq6xx6blx.css';
import '../../css/d/d924_gv1g.css';
import '../../css/p/puq9kbcal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="s2r-2tlnx"/><path class="l2xogla2k"/><path class="fpv7y5b4w"/><path class="dq6xx6blx"/><path class="d924_gv1g"/><path class="puq9kbcal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-pile-duotone"} {...others} />);
}

export default Component;
