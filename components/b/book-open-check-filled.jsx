import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bg2ejdbaq.css';
import '../../css/u/u2lqqn7tv.css';
import '../../css/l/levsxzrys.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGjYbYutFt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bg2ejdbaq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u2lqqn7tv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="levsxzrys"/></g></mask><rect mask="url(#SVGjYbYutFt)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-open-check-filled"} {...others} />);
}

export default Component;
