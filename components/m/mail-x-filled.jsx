import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/n6bpeyk6y.css';
import '../../css/v/vxvoy5b3n.css';
import '../../css/o/orcc3n9gi.css';
import '../../css/d/dm9erwber.css';
import '../../css/l/l66__849w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGnkl8hc2C" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n6bpeyk6y"/></mask><g mask="url(#SVGnkl8hc2C)"><path class="vxvoy5b3n"/></g><path class="orcc3n9gi"/><path class="dm9erwber"/><path class="l66__849w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-x-filled"} {...others} />);
}

export default Component;
