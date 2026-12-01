import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ew56alopc.css';
import '../../css/k/kvmuxdafb.css';
import '../../css/c/c3v_g_mjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ew56alopc"/><path class="kvmuxdafb"/><circle class="c3v_g_mjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-running"} {...others} />);
}

export default Component;
