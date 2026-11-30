import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i60akbcsc.css';
import '../../css/o/o0hsj73tn.css';
import '../../css/z/zs9qq-i1r.css';
import '../../css/r/rmktywb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMJnNeIRe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i60akbcsc"/><path class="o0hsj73tn"/></mask><g mask="url(#SVGMJnNeIRe)"><path class="zs9qq-i1r"/><path class="rmktywb5f"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shopping-bag-filled"} {...others} />);
}

export default Component;
