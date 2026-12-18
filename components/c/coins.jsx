import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iiqkhfbwa.css';
import '../../css/o/o6tr8k-sm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="iiqkhfbwa"/><line x1="14.5" x2="14.5" y1="12" y2="17"/><path class="o6tr8k-sm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coins"} {...others} />);
}

export default Component;
