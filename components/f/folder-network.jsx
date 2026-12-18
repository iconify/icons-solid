import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zkjqy2wsg.css';
import '../../css/r/rbib5ybhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zkjqy2wsg"/><line x1="12" x2="12" y1="14.5" y2="17"/><rect class="rbib5ybhc"/><line x1="3" x2="10" y1="19" y2="19"/><line x1="14" x2="21" y1="19" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folder-network"} {...others} />);
}

export default Component;
