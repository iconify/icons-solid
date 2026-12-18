import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ra06ugb2w.css';
import '../../css/r/roppwn1ta.css';
import '../../css/q/q7b317bvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ra06ugb2w"/><line x1="8.25" x2="20.5" y1="12" y2="12"/><path class="roppwn1ta"/><path class="q7b317bvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:load-balancer"} {...others} />);
}

export default Component;
