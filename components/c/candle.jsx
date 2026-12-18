import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vmza5i_gt.css';
import '../../css/l/l2ypqxbao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vmza5i_gt"/><line x1="6" x2="18" y1="21" y2="21"/><line x1="12" x2="12" y1="10.5" y2="9.25"/><path class="l2ypqxbao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:candle"} {...others} />);
}

export default Component;
