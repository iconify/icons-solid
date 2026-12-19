import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/y/y3vwr7v-k.css';
import '../../css/y/y8yvklbid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vx2-p1bjy"/><g class="fj-6xh4wb"><path class="y3vwr7v-k"/><path class="y8yvklbid"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-edit-twotone"} {...others} />);
}

export default Component;
