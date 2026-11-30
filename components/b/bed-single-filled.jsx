import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g126vi2ko.css';
import '../../css/q/qf_5v1-yz.css';
import '../../css/x/xyj-l9cjp.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlNoltasO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g126vi2ko"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qf_5v1-yz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xyj-l9cjp"/></g></mask><rect mask="url(#SVGlNoltasO)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bed-single-filled"} {...others} />);
}

export default Component;
