import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hwf573-1v.css';
import '../../css/z/zix66fb7i.css';
import '../../css/k/kk2h1dnjo.css';
import '../../css/w/w1lpoccej.css';
import '../../css/q/qy6s686ad.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGwIHKLeWn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hwf573-1v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zix66fb7i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kk2h1dnjo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w1lpoccej"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qy6s686ad"/></g></mask><rect mask="url(#SVGwIHKLeWn)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-pull-request-arrow-filled"} {...others} />);
}

export default Component;
