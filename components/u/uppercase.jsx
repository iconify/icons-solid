import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zk3avd7zg.css';
import '../../css/n/ny_iprp7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zk3avd7zg"/><line x1="4.05" x2="9.95" y1="15" y2="15"/><path class="ny_iprp7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:uppercase"} {...others} />);
}

export default Component;
