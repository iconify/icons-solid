import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpotdwb9e.css';
import '../../css/m/mvpabr0iw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zpotdwb9e"/><path class="mvpabr0iw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sanitary-pad"} {...others} />);
}

export default Component;
