import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r5v9ls46b.css';
import '../../css/o/oyzzofbpa.css';
import '../../css/z/zgat-acwx.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r5v9ls46b"/><path class="oyzzofbpa"/><path class="zgat-acwx"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:maximize-square"} {...others} />);
}

export default Component;
