import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/olby6qb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="olby6qb0l"/><line x1="12" x2="12" y1="12.5" y2="18"/><line x1="14.38" x2="9.62" y1="13.88" y2="16.63"/><line x1="14.38" x2="9.62" y1="16.63" y2="13.88"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cold-chain"} {...others} />);
}

export default Component;
