import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/etv79mbsr.css';
import '../../css/t/tekyb123m.css';
import '../../css/w/w3txhhihf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="etv79mbsr"/><path class="tekyb123m"/><path class="w3txhhihf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:island"} {...others} />);
}

export default Component;
