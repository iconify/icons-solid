import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtgggzb5l.css';
import '../../css/e/e09loeswr.css';
import '../../css/j/js8f_3i6a.css';
import '../../css/a/ate350gsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rtgggzb5l"/><path class="e09loeswr"/><path class="js8f_3i6a"/><path class="ate350gsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-remove-twotone"} {...others} />);
}

export default Component;
