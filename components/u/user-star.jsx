import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e5o-5eeiz.css';
import '../../css/q/q6u36hbwk.css';
import '../../css/y/y2l57abhe.css';
import '../../css/b/btpzi4bss.css';
import '../../css/o/ot75xvqrm.css';
import '../../css/c/c7hg318cp.css';
import '../../css/c/cklcrbl0q.css';
import '../../css/n/ngc-hyb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e5o-5eeiz"/><path class="q6u36hbwk wm-s"/><path class="y2l57abhe"/><path class="btpzi4bss wm-shine"/><path class="ot75xvqrm wm-k"/><path class="c7hg318cp wm-s"/><path class="cklcrbl0q"/><path class="ngc-hyb7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:user-star"} {...others} />);
}

export default Component;
