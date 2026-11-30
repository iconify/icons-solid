import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/aksbol4aw.css';
import '../../css/e/etipas-ki.css';
import '../../css/j/jftyd1lgo.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDjkDGbVa" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aksbol4aw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="etipas-ki"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jftyd1lgo"/></g></mask><rect mask="url(#SVGDjkDGbVa)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:goal-filled"} {...others} />);
}

export default Component;
