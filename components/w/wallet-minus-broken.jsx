import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ao9up9b5s.css';
import '../../css/p/p91z6ib7j.css';
import '../../css/e/es-8kebbr.css';
import '../../css/x/xbmabko5p.css';
import '../../css/r/rra49seoe.css';
import '../../css/x/xzg5c16xf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ao9up9b5s"/><path class="p91z6ib7j"/><path class="es-8kebbr"/><path class="xbmabko5p"/><path class="rra49seoe"/><path class="xzg5c16xf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-minus-broken"} {...others} />);
}

export default Component;
