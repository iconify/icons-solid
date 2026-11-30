import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/pesb89b7i.css';
import '../../css/l/lpvgtmbts.css';
import '../../css/a/aig6su53a.css';
import '../../css/q/q9cb5eypx.css';
import '../../css/z/zt6emqb5k.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGIhRHtckK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pesb89b7i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lpvgtmbts"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aig6su53a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q9cb5eypx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zt6emqb5k"/></g></mask><rect mask="url(#SVGIhRHtckK)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gavel-filled"} {...others} />);
}

export default Component;
