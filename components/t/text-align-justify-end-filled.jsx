import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/e/e8id81bnf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGO8SsOb6n" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k6nj2fbya"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ae-e09b3w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e8id81bnf"/></g></mask><rect mask="url(#SVGO8SsOb6n)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-align-justify-end-filled"} {...others} />);
}

export default Component;
