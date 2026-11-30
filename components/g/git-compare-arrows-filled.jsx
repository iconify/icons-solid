import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hwf573-1v.css';
import '../../css/q/qy6s686ad.css';
import '../../css/w/w1lpoccej.css';
import '../../css/k/kk2h1dnjo.css';
import '../../css/e/exxg4mb0x.css';
import '../../css/a/ame98ebcd.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGxicgAZYA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hwf573-1v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qy6s686ad"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w1lpoccej"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kk2h1dnjo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="exxg4mb0x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ame98ebcd"/></g></mask><rect mask="url(#SVGxicgAZYA)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-compare-arrows-filled"} {...others} />);
}

export default Component;
