import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/orqso6b1c.css';
import '../../css/a/ao68kdbhk.css';
import '../../css/i/it-bbk07v.css';
import '../../css/l/l5y3qehpz.css';
import '../../css/w/w8n18ru6h.css';
import '../../css/o/o-99zybwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGbhT4yCsy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="orqso6b1c"/><path class="ao68kdbhk"/></mask><g mask="url(#SVGbhT4yCsy)"><path class="it-bbk07v"/><path class="l5y3qehpz"/><path class="w8n18ru6h"/><path class="o-99zybwe"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:footprints-filled"} {...others} />);
}

export default Component;
