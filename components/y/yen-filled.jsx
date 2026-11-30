import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a6tpycbpp.css';
import '../../css/b/bxgn21bls.css';
import '../../css/g/gcalxb98a.css';
import '../../css/q/qtxvlht3c.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG5KbAscBM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a6tpycbpp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bxgn21bls"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gcalxb98a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qtxvlht3c"/></g></mask><rect mask="url(#SVG5KbAscBM)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:yen-filled"} {...others} />);
}

export default Component;
