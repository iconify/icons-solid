import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/je_-esb4f.css';
import '../../css/e/ejyc52bwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="je_-esb4f"/><path class="ejyc52bwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:link-plus"} {...others} />);
}

export default Component;
