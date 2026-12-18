import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fa4-eublk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fa4-eublk"/><line x1="9" x2="15" y1="11" y2="16.5"/><line x1="15" x2="9" y1="11" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fuel-can"} {...others} />);
}

export default Component;
