import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p16ppujcb.css';
import '../../css/k/kcx08hbdu.css';
import '../../css/u/u1dhdzb-o.css';
import '../../css/e/et3nh6dxz.css';
import '../../css/q/q3yoqw9pe.css';
import '../../css/c/caoh07bst.css';
import '../../css/j/j9jhwabec.css';
import '../../css/r/r0wmkeben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="p16ppujcb"/><path class="kcx08hbdu"/><path class="u1dhdzb-o wm-shine"/><path class="et3nh6dxz wm-k"/><path class="q3yoqw9pe wm-a"/><path class="caoh07bst"/><path class="j9jhwabec"/><path class="r0wmkeben wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tree-pine"} {...others} />);
}

export default Component;
