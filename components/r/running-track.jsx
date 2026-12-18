import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh0nnqfbh.css';
import '../../css/j/j1-anqbom.css';
import '../../css/d/dqqydsjrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lh0nnqfbh"/><rect class="j1-anqbom"/><rect class="dqqydsjrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:running-track"} {...others} />);
}

export default Component;
