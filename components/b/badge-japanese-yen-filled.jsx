import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o8u77ibvb.css';
import '../../css/q/qs3lh8bmi.css';
import '../../css/s/s362dq5iy.css';
import '../../css/e/ekihwxo7i.css';
import '../../css/a/a6154nbnf.css';
import '../../css/n/n8j4qgbdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGDrtPFe6k" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o8u77ibvb"/><path class="qs3lh8bmi"/><path class="s362dq5iy"/><path class="ekihwxo7i"/></mask><g mask="url(#SVGDrtPFe6k)"><path class="a6154nbnf"/><path class="n8j4qgbdl"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-japanese-yen-filled"} {...others} />);
}

export default Component;
