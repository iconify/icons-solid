import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yly2b1brz.css';
import '../../css/r/r2o0_9b8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yly2b1brz"/><line x1="13.25" x2="21" y1="20.5" y2="20.5"/><path class="r2o0_9b8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tsunami"} {...others} />);
}

export default Component;
