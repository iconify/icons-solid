import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j8u59ubth.css';
import '../../css/p/pm401eb5x.css';
import '../../css/l/lutw4bu4s.css';
import '../../css/k/km77n5okb.css';
import '../../css/c/cam5-dzas.css';
import '../../css/c/c2dvy5bdn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGcIlWyTKI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j8u59ubth"/><path class="pm401eb5x"/><path class="lutw4bu4s"/><path class="km77n5okb"/></mask><g mask="url(#SVGcIlWyTKI)"><path class="cam5-dzas"/><path class="c2dvy5bdn"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticker-filled"} {...others} />);
}

export default Component;
