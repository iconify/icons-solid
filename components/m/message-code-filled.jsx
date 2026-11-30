import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/eap_2z9jn.css';
import '../../css/o/o6pshj_9i.css';
import '../../css/o/orijt-b6y.css';
import '../../css/j/jcbc7rpks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG1hXT8cSX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="eap_2z9jn"/><path class="o6pshj_9i"/></mask><g mask="url(#SVG1hXT8cSX)"><path class="orijt-b6y"/><path class="jcbc7rpks"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-code-filled"} {...others} />);
}

export default Component;
