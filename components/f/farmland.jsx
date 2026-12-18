import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zt7kqx0dn.css';
import '../../css/o/o6hykmb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zt7kqx0dn"/><line x1="10.25" x2="9" y1="11.5" y2="20.5"/><line x1="13.75" x2="15" y1="11.5" y2="20.5"/><path class="o6hykmb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:farmland"} {...others} />);
}

export default Component;
