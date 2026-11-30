import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/ou2us5c6x.css';
import '../../css/z/zr4e7bbkf.css';
import '../../css/w/wpwsuacjw.css';
import '../../css/i/i1uew6b0p.css';
import '../../css/r/rdzqzfl2t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG4YqXdc1T" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ou2us5c6x"/></mask><g mask="url(#SVG4YqXdc1T)"><path class="zr4e7bbkf"/><path class="wpwsuacjw"/><path class="i1uew6b0p"/></g><path class="rdzqzfl2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouse-left-filled"} {...others} />);
}

export default Component;
