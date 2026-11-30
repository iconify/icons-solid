import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qtj-xccdg.css';
import '../../css/r/ri23fjhzm.css';
import '../../css/a/arq593bkp.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGjEGo4d3F" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qtj-xccdg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ri23fjhzm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="arq593bkp"/></g></mask><rect mask="url(#SVGjEGo4d3F)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-sagittarius-filled"} {...others} />);
}

export default Component;
