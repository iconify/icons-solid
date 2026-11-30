import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/y/y8ozujb9x.css';
import '../../css/j/jeo255b8v.css';
import '../../css/e/er5zrh0nz.css';
import '../../css/v/vyrdb_1li.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGHs0AjYFi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y8ozujb9x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jeo255b8v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="er5zrh0nz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vyrdb_1li"/></g></mask><rect mask="url(#SVGHs0AjYFi)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scissors-filled"} {...others} />);
}

export default Component;
