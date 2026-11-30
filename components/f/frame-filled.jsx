import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/soo_6ub8w.css';
import '../../css/n/n2e1t4bmw.css';
import '../../css/k/k4ftasb6t.css';
import '../../css/a/a7xitmbfs.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDGGKdcTB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="soo_6ub8w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n2e1t4bmw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k4ftasb6t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a7xitmbfs"/></g></mask><rect mask="url(#SVGDGGKdcTB)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:frame-filled"} {...others} />);
}

export default Component;
