import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x0d5g-4py.css';
import '../../css/z/z93lb3bsv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="x0d5g-4py"/><path class="z93lb3bsv"/><line x1="14.5" x2="18.5" y1="13.75" y2="13.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-battery"} {...others} />);
}

export default Component;
