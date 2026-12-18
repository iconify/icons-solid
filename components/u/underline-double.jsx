import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8c6t3bur.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u8c6t3bur"/><line x1="5" x2="19" y1="17" y2="17"/><line x1="5" x2="19" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:underline-double"} {...others} />);
}

export default Component;
