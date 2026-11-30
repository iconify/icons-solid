import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cbsibdc3t.css';
import '../../css/h/h7c0m2_by.css';
import '../../css/h/hm-bdhbib.css';
import '../../css/q/q0yllcclq.css';
import '../../css/z/ztid7wbvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGqq6nVdnj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cbsibdc3t"/></mask><mask id="SVGXWwAkSTh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="h7c0m2_by"/></mask><g mask="url(#SVGqq6nVdnj)"><path class="hm-bdhbib"/><path class="q0yllcclq"/></g><g mask="url(#SVGXWwAkSTh)"><path class="ztid7wbvv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mango-filled"} {...others} />);
}

export default Component;
