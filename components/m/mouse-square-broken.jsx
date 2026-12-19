import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhw7iybis.css';
import '../../css/q/qapithofq.css';
import '../../css/h/hagf1_bsa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bhw7iybis"/><path class="qapithofq"/><path class="hagf1_bsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-square-broken"} {...others} />);
}

export default Component;
