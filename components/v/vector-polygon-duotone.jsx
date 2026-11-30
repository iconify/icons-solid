import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/h8ckf_qfb.css';
import '../../css/o/od5x6bb_a.css';
import '../../css/o/oas29_v6a.css';
import '../../css/q/qbqlj1bwg.css';
import '../../css/z/zthpgcm6v.css';
import '../../css/o/oran4bcja.css';
import '../../css/k/kkc71-acu.css';
import '../../css/h/hw6xtvbbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="h8ckf_qfb"/><path class="od5x6bb_a"/><path class="oas29_v6a"/><path class="qbqlj1bwg"/><path class="zthpgcm6v"/><path class="oran4bcja"/><path class="kkc71-acu"/><path class="hw6xtvbbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vector-polygon-duotone"} {...others} />);
}

export default Component;
