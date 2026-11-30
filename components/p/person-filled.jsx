import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bv5jne_7b.css';
import '../../css/m/ma073nbaz.css';
import '../../css/u/uj4jcn_-m.css';
import '../../css/m/mxzk029nb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG0N0oqEzo" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bv5jne_7b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ma073nbaz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uj4jcn_-m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mxzk029nb"/></g></mask><rect mask="url(#SVG0N0oqEzo)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:person-filled"} {...others} />);
}

export default Component;
