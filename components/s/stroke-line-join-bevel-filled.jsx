import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/notmamn6t.css';
import '../../css/k/k3lkubb4e.css';
import '../../css/j/jfr8oub-h.css';
import '../../css/y/y3m__234k.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGUkf8fb3G" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="notmamn6t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k3lkubb4e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jfr8oub-h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y3m__234k"/></g></mask><rect mask="url(#SVGUkf8fb3G)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stroke-line-join-bevel-filled"} {...others} />);
}

export default Component;
