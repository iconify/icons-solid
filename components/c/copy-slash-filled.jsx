import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/db1le5skn.css';
import '../../css/p/po3v5bb-i.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/z/zlf7r1kic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlDW2R5Zy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="db1le5skn"/></mask><g mask="url(#SVGlDW2R5Zy)"><path class="po3v5bb-i"/><path class="pn1hbltyw"/></g><path class="zlf7r1kic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:copy-slash-filled"} {...others} />);
}

export default Component;
