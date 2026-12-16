import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ew9nsebxo.css';
import '../../css/z/zpwvf7p3r.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/j/jv4u9ib9x.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ew9nsebxo"/><path class="zpwvf7p3r"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="jv4u9ib9x wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-audio"} {...others} />);
}

export default Component;
