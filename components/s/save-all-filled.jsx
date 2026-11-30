import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/a96_i1bli.css';
import '../../css/v/vxtlwpm7m.css';
import '../../css/k/kl-bk9b2n.css';
import '../../css/m/ms_pyhbht.css';
import '../../css/t/t3w8yqyck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGv7FcYbOQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="a96_i1bli"/><path class="vxtlwpm7m"/></mask><g mask="url(#SVGv7FcYbOQ)"><path class="kl-bk9b2n"/><path class="ms_pyhbht"/></g><path class="t3w8yqyck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-all-filled"} {...others} />);
}

export default Component;
