import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wm4nob4vv.css';
import '../../css/l/lbaenvbgi.css';
import '../../css/a/at6v2z1pt.css';
import '../../css/f/f19t7-6vf.css';
import '../../css/u/uh_0vyb5j.css';
import '../../css/p/ph-uey-hw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wm4nob4vv"/><path class="lbaenvbgi"/><circle class="at6v2z1pt"/><circle class="f19t7-6vf"/><circle class="uh_0vyb5j"/><circle class="ph-uey-hw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rhino"} {...others} />);
}

export default Component;
