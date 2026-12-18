import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-k34i98w.css';
import '../../css/q/q0jc8obxd.css';
import '../../css/g/g79dfsb7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l-k34i98w"/><circle class="q0jc8obxd"/><path class="g79dfsb7q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cart-off"} {...others} />);
}

export default Component;
