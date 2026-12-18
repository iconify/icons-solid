import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngezmqbpu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ngezmqbpu"/><line x1="12" x2="12" y1="21.25" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:monstera"} {...others} />);
}

export default Component;
