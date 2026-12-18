import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_0tfacji.css';
import '../../css/e/egql-pzql.css';
import '../../css/r/rby9iw4ui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u_0tfacji"/><rect class="egql-pzql"/><rect class="rby9iw4ui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paste"} {...others} />);
}

export default Component;
