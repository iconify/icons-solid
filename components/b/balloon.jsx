import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h84dd9lju.css';
import '../../css/b/b5gmmbbbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h84dd9lju"/><path class="b5gmmbbbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:balloon"} {...others} />);
}

export default Component;
