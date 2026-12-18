import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ait6-4riz.css';
import '../../css/i/i7n9xbcph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ait6-4riz"/><path class="i7n9xbcph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bell-pepper"} {...others} />);
}

export default Component;
