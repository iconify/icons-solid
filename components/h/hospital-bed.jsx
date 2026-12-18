import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/reolukn5f.css';
import '../../css/t/tbv1ubc9c.css';
import '../../css/j/j1cmipagw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="reolukn5f"/><circle class="tbv1ubc9c"/><circle class="j1cmipagw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hospital-bed"} {...others} />);
}

export default Component;
