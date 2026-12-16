import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kgr9m0bmi.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/l/lzdtju0vp.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kgr9m0bmi"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="lzdtju0vp wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-minus"} {...others} />);
}

export default Component;
