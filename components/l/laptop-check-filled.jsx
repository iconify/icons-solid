import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/p6t77he-p.css';
import '../../css/t/tikd98e_a.css';
import '../../css/g/g5yevhbzo.css';
import '../../css/c/cjsg0ab2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGFiKWqbOG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="p6t77he-p"/></mask><g mask="url(#SVGFiKWqbOG)"><path class="tikd98e_a"/><path class="g5yevhbzo"/></g><path class="cjsg0ab2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:laptop-check-filled"} {...others} />);
}

export default Component;
