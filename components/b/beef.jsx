import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dy7frsb8c.css';
import '../../css/k/k_3-1yb3x.css';
import '../../css/q/qvb7uz8ix.css';
import '../../css/i/i6noovbzm.css';
import '../../css/s/s-ppciy4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dy7frsb8c"/><path class="k_3-1yb3x"/><path class="qvb7uz8ix wm-k"/><path class="i6noovbzm wm-k"/><path class="s-ppciy4a wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:beef"} {...others} />);
}

export default Component;
