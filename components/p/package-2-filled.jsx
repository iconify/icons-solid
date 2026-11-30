import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hnk6tlbyl.css';
import '../../css/p/psrj7np1j.css';
import '../../css/d/dn1grjbur.css';
import '../../css/f/f3pjwobct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGNERTOcut" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hnk6tlbyl"/><path class="psrj7np1j"/></mask><g mask="url(#SVGNERTOcut)"><path class="dn1grjbur"/><path class="f3pjwobct"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-2-filled"} {...others} />);
}

export default Component;
