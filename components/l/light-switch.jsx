import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jouqgratb.css';
import '../../css/s/scc3vjf9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jouqgratb"/><rect class="scc3vjf9j"/><line x1="9" x2="15" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:light-switch"} {...others} />);
}

export default Component;
