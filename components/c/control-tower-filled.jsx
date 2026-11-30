import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qhii6_b9u.css';
import '../../css/t/t6nhr2bnl.css';
import '../../css/l/le2pdwbjd.css';
import '../../css/l/l85ghebtd.css';
import '../../css/d/d3ofwzbid.css';
import '../../css/k/k-kwsetci.css';
import '../../css/i/i3bp07uhx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGE5cOCe0I" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qhii6_b9u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t6nhr2bnl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="le2pdwbjd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l85ghebtd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d3ofwzbid"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k-kwsetci"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i3bp07uhx"/></g></mask><rect mask="url(#SVGE5cOCe0I)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:control-tower-filled"} {...others} />);
}

export default Component;
