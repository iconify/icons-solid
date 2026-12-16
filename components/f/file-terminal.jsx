import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i16e557bc.css';
import '../../css/v/vbvl2nb0b.css';
import '../../css/y/yr1zxnv1e.css';
import '../../css/q/qixjxoxmq.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i16e557bc wm-k"/><path class="vbvl2nb0b wm-shine"/><path class="wm-shine yr1zxnv1e"/><path class="qixjxoxmq wm-shine"/><path class="u7l_q6bhh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:file-terminal"} {...others} />);
}

export default Component;
