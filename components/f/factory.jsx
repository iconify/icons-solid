import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y_x4q8uvy.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/j/jtt3eemwv.css';
import '../../css/f/f1u4vcbye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="y_x4q8uvy"/><path class="tr3frx9dn"/><path class="jtt3eemwv"/><path class="f1u4vcbye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:factory"} {...others} />);
}

export default Component;
