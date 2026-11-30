import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/ammae8b9m.css';
import '../../css/m/mvn96nb-r.css';
import '../../css/l/lgk2jsbps.css';
import '../../css/d/duyzl7a3k.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGdwJE3bGF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ammae8b9m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mvn96nb-r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lgk2jsbps"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="duyzl7a3k"/></g></mask><rect mask="url(#SVGdwJE3bGF)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-scorpio-filled"} {...others} />);
}

export default Component;
