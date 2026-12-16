import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uecgthbqk.css';
import '../../css/j/jn9e_rbst.css';
import '../../css/l/l3uhytb6s.css';
import '../../css/g/gr51g0biu.css';
import '../../css/c/c1z3e21qj.css';
import '../../css/c/c6mo7m0bg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="uecgthbqk wm-deco"/><path class="jn9e_rbst wm-deco"/><path class="l3uhytb6s wm-deco"/><path class="gr51g0biu wm-k"/><path class="c1z3e21qj wm-s"/><path class="c6mo7m0bg wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:user-key-blueprint"} {...others} />);
}

export default Component;
