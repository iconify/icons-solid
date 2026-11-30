import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/kluqwjbel.css';
import '../../css/w/ww21lfsnw.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/k/kt9pv4gud.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCu6FzbCh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kluqwjbel"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ww21lfsnw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g5fcbqbnu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kt9pv4gud"/></g></mask><rect mask="url(#SVGCu6FzbCh)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clock-arrow-left-filled"} {...others} />);
}

export default Component;
