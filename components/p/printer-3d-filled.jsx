import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/df68e0bug.css';
import '../../css/d/dr12_eb7x.css';
import '../../css/h/h-720p16o.css';
import '../../css/o/oifr9zbpt.css';
import '../../css/b/bbtrl8fsf.css';
import '../../css/c/cgv9nbbdr.css';
import '../../css/r/r9svv324p.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGvzkYcehB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="df68e0bug"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dr12_eb7x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h-720p16o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oifr9zbpt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bbtrl8fsf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cgv9nbbdr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r9svv324p"/></g></mask><rect mask="url(#SVGvzkYcehB)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:printer-3d-filled"} {...others} />);
}

export default Component;
