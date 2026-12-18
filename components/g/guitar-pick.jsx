import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cpat4-nfy.css';
import '../../css/p/pov9i39tx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cpat4-nfy"/><path class="pov9i39tx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:guitar-pick"} {...others} />);
}

export default Component;
