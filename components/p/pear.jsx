import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yovvz8vii.css';
import '../../css/d/d-2zqeb9r.css';
import '../../css/a/a8bvf2o4k.css';
import '../../css/m/m692q_bnr.css';
import '../../css/t/t0vf2wblu.css';
import '../../css/e/e3lpy_k2y.css';
import '../../css/h/hpfdgj90j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yovvz8vii"/><path class="d-2zqeb9r"/><path class="a8bvf2o4k wm-shine"/><path class="m692q_bnr wm-k"/><path class="t0vf2wblu wm-a"/><path class="e3lpy_k2y"/><path class="hpfdgj90j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pear"} {...others} />);
}

export default Component;
