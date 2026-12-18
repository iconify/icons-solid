import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kkodiacys.css';
import '../../css/l/lcpiukbih.css';
import '../../css/e/e3b8olb_a.css';
import '../../css/g/gy-29-4dl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kkodiacys"/><rect class="lcpiukbih"/><rect class="e3b8olb_a"/><path class="gy-29-4dl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:charging-station"} {...others} />);
}

export default Component;
