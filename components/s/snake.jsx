import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/st80tfnyf.css';
import '../../css/k/k68bumf9v.css';
import '../../css/z/zfeinab5v.css';
import '../../css/e/e4fbitb2c.css';
import '../../css/n/nq2r12gjr.css';
import '../../css/m/mvdkhvgta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="st80tfnyf wm-k"/><path class="k68bumf9v wm-k"/><path class="wm-k zfeinab5v"/><path class="e4fbitb2c wm-k"/><path class="nq2r12gjr wm-shine"/><path class="mvdkhvgta wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:snake"} {...others} />);
}

export default Component;
