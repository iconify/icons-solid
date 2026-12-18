import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k8f-6wbsg.css';
import '../../css/o/o8c863bgq.css';
import '../../css/k/k_fnk18iw.css';
import '../../css/k/kwfn_faep.css';
import '../../css/d/d8snnh55d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="k8f-6wbsg"/><path class="o8c863bgq"/><circle class="k_fnk18iw"/><path class="kwfn_faep"/><circle class="d8snnh55d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:yo-yo"} {...others} />);
}

export default Component;
