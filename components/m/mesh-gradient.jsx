import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/j/jtq-0-bgy.css';
import '../../css/h/hqecb7trl.css';
import '../../css/p/peiq2hfxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="jtq-0-bgy"/><path class="hqecb7trl"/><circle class="peiq2hfxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mesh-gradient"} {...others} />);
}

export default Component;
