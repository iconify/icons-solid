import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f-c64gb5k.css';
import '../../css/a/artlr2bsq.css';
import '../../css/r/rfrrxvbhp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f-c64gb5k"/><path class="artlr2bsq"/><circle class="rfrrxvbhp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baseball-field"} {...others} />);
}

export default Component;
