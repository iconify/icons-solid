import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qf1a50pez.css';
import '../../css/g/g7-trzb9h.css';
import '../../css/a/apkiv1b5j.css';
import '../../css/h/hj0dggb7p.css';
import '../../css/g/g-v4daclf.css';
import '../../css/j/j2txfleua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qf1a50pez"/><path class="g7-trzb9h"/><path class="apkiv1b5j"/></g><path class="hj0dggb7p"/><path class="g-v4daclf"/><path class="j2txfleua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-bing-duotone"} {...others} />);
}

export default Component;
