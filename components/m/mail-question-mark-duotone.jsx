import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cp99wib-m.css';
import '../../css/f/fsppn6b1e.css';
import '../../css/s/sigei6ulc.css';
import '../../css/k/k8_ao_byi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cp99wib-m"/><path class="fsppn6b1e"/><path class="sigei6ulc"/><path class="k8_ao_byi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:mail-question-mark-duotone"} {...others} />);
}

export default Component;
