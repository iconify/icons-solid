import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_0tfacji.css';
import '../../css/e/egql-pzql.css';
import '../../css/f/fyfj_o0sz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u_0tfacji"/><rect class="egql-pzql"/><path class="fyfj_o0sz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paste-settings"} {...others} />);
}

export default Component;
