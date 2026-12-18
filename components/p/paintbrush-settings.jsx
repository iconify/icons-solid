import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/natcxcbwg.css';
import '../../css/t/t-y3vem1k.css';
import '../../css/o/o9d05xbyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="natcxcbwg"/><path class="t-y3vem1k"/><path class="o9d05xbyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paintbrush-settings"} {...others} />);
}

export default Component;
