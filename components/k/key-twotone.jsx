import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t7tboqd6s.css';
import '../../css/i/iolewmbeh.css';
import '../../css/h/h-pjtyvhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t7tboqd6s"/><path class="iolewmbeh"/><path class="h-pjtyvhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:key-twotone"} {...others} />);
}

export default Component;
