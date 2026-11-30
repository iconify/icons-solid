import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sdsuvnbqp.css';
import '../../css/w/wt5g5fx9r.css';
import '../../css/o/oscfbdt-k.css';
import '../../css/b/b97zolbna.css';
import '../../css/w/wzbtc512b.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGh3NNpcdD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sdsuvnbqp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wt5g5fx9r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oscfbdt-k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b97zolbna"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wzbtc512b"/></g></mask><rect mask="url(#SVGh3NNpcdD)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:radio-filled"} {...others} />);
}

export default Component;
