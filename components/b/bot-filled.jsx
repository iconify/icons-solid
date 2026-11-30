import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gzbd9dwwu.css';
import '../../css/e/etdx4vbde.css';
import '../../css/r/rkls5kb5q.css';
import '../../css/d/d-2cwwhcx.css';
import '../../css/w/w7_vazn9d.css';
import '../../css/j/jf_jxl9ge.css';
import '../../css/z/zs2gk_6va.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPEspXb9B" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gzbd9dwwu"/><path class="etdx4vbde"/></mask><g mask="url(#SVGPEspXb9B)"><path class="rkls5kb5q"/><path class="d-2cwwhcx"/></g><path class="w7_vazn9d"/><path class="jf_jxl9ge"/><path class="zs2gk_6va"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bot-filled"} {...others} />);
}

export default Component;
