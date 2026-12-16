import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/im8m9zret.css';
import '../../css/b/b5sss3i8f.css';
import '../../css/v/vhmmlsugl.css';
import '../../css/s/sdswpzb7r.css';
import '../../css/f/f6qq51jnz.css';
import '../../css/q/qxjr1_b3l.css';
import '../../css/o/omv2m3b5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="im8m9zret"/><path class="b5sss3i8f"/><path class="vhmmlsugl wm-shine"/><path class="sdswpzb7r wm-k"/><path class="f6qq51jnz wm-a"/><path class="qxjr1_b3l"/><path class="omv2m3b5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:flask-round"} {...others} />);
}

export default Component;
