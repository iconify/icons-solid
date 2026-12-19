import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/skvn8yiei.css';
import '../../css/n/nhnmdhb5z.css';
import '../../css/n/nhgs4cc9u.css';
import '../../css/k/kz1lcmb8c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="skvn8yiei"/><path class="nhnmdhb5z"/></g><path class="nhgs4cc9u"/><path class="kz1lcmb8c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-2-duotone"} {...others} />);
}

export default Component;
