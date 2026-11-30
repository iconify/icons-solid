import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zr71dab9u.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/u/uc33krmrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGky6QLcKH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zr71dab9u"/></mask><g mask="url(#SVGky6QLcKH)"><path class="y0_15_1dp"/></g><path class="uc33krmrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-marked-filled"} {...others} />);
}

export default Component;
