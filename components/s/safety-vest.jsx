import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjyg-qbtu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vjyg-qbtu"/><line x1="12" x2="12" y1="10" y2="20.5"/><line x1="4.5" x2="19.5" y1="13.5" y2="13.5"/><line x1="4.5" x2="19.5" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:safety-vest"} {...others} />);
}

export default Component;
