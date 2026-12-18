import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvpgyud4e.css';
import '../../css/r/riuy8619f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jvpgyud4e"/><path class="riuy8619f"/><line x1="10.5" x2="10.5" y1="5" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:airship"} {...others} />);
}

export default Component;
