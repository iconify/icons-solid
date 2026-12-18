import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aj_lxir8y.css';
import '../../css/x/xvcpklb8n.css';
import '../../css/p/pmlmm1bzs.css';
import '../../css/p/pq4vcs1ul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aj_lxir8y"/><path class="xvcpklb8n"/><rect class="pmlmm1bzs"/><rect class="pq4vcs1ul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pipe"} {...others} />);
}

export default Component;
