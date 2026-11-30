import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kyb-oew-b.css';
import '../../css/y/yc8qo8o1u.css';
import '../../css/c/clvdnoaat.css';
import '../../css/o/orijt-b6y.css';
import '../../css/j/jcbc7rpks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGWSXhiKuO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kyb-oew-b"/><path class="yc8qo8o1u"/><path class="clvdnoaat"/></mask><g mask="url(#SVGWSXhiKuO)"><path class="orijt-b6y"/><path class="jcbc7rpks"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-more-filled"} {...others} />);
}

export default Component;
