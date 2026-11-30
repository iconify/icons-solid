import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ajtz_cc0l.css';
import '../../css/a/acku-dbdm.css';
import '../../css/z/zpwc4yfqg.css';
import '../../css/n/n0o7ixb_w.css';
import '../../css/z/zict2q9lv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGdT9reFCr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ajtz_cc0l"/><path class="acku-dbdm"/><path class="zpwc4yfqg"/></mask><g mask="url(#SVGdT9reFCr)"><path class="n0o7ixb_w"/><path class="zict2q9lv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ad-filled"} {...others} />);
}

export default Component;
