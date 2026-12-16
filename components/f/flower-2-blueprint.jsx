import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/juq0cxezp.css';
import '../../css/l/lxjllswkk.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/v/vrkq9whdl.css';
import '../../css/n/nz5bgwbfh.css';
import '../../css/x/xfwbgiquy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="juq0cxezp wm-deco"/><path class="lxjllswkk wm-deco"/><path class="f22o3bcfn wm-deco"/><path class="vrkq9whdl wm-k"/><path class="nz5bgwbfh wm-a"/><path class="wm-k xfwbgiquy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flower-2-blueprint"} {...others} />);
}

export default Component;
