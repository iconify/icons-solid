import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/mfmmipbqs.css';
import '../../css/f/fofmzi9ye.css';
import '../../css/p/p0hi_9aen.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPzO18dJp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mfmmipbqs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fofmzi9ye"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p0hi_9aen"/></g></mask><rect mask="url(#SVGPzO18dJp)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:plant-pot-filled"} {...others} />);
}

export default Component;
