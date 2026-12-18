import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ea8uqabaz.css';
import '../../css/i/i7puphtoo.css';
import '../../css/d/d2mfbvbtf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ea8uqabaz"/><path class="i7puphtoo"/><line x1="2.75" x2="15.75" y1="15" y2="15"/><path class="d2mfbvbtf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:business-travel"} {...others} />);
}

export default Component;
