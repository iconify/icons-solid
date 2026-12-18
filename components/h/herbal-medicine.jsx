import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/usupbvbyz.css';
import '../../css/l/lqm5sho6n.css';
import '../../css/a/ahs3s-13z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="usupbvbyz"/><rect class="lqm5sho6n"/><path class="ahs3s-13z"/><line x1="15.5" x2="18.75" y1="21" y2="15.25"/><line x1="6" x2="10.5" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:herbal-medicine"} {...others} />);
}

export default Component;
