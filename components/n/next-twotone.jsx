import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jv8g2s4vm.css';
import '../../css/s/spc7d2i5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jv8g2s4vm"/><path class="spc7d2i5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:next-twotone"} {...others} />);
}

export default Component;
