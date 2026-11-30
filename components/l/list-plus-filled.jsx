import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/x/x2sfcqbvg.css';
import '../../css/n/n-dhtrytr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGeRZsGcmr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpqeanbke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qglsdwbfm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vasg4w-gm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x2sfcqbvg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n-dhtrytr"/></g></mask><rect mask="url(#SVGeRZsGcmr)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-plus-filled"} {...others} />);
}

export default Component;
