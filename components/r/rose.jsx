import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gre-szfdv.css';
import '../../css/d/dnfic3euz.css';
import '../../css/q/qfnkuhbyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gre-szfdv"/><path class="dnfic3euz"/><line x1="12" x2="12" y1="14.5" y2="21"/><path class="qfnkuhbyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rose"} {...others} />);
}

export default Component;
