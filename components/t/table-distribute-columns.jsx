import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wcfb1jwjl.css';
import '../../css/f/f9tpfackm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wcfb1jwjl"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/><line x1="3.5" x2="20.5" y1="5" y2="5"/><path class="f9tpfackm"/><line x1="9" x2="9" y1="3.5" y2="6.5"/><line x1="15" x2="15" y1="3.5" y2="6.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-distribute-columns"} {...others} />);
}

export default Component;
