import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gnwak9bsi.css';
import '../../css/j/j9xfchxcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gnwak9bsi"/><path class="j9xfchxcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hearing-aid"} {...others} />);
}

export default Component;
