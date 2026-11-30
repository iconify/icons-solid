import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j-ovddc3o.css';
import '../../css/b/bxnlxrsip.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/v/vfatv1q-e.css';
import '../../css/i/ieo6kn84w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j-ovddc3o"/><path class="bxnlxrsip"/><path class="sxs-rfblv"/><path class="vfatv1q-e"/><path class="ieo6kn84w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:headphone-off"} {...others} />);
}

export default Component;
