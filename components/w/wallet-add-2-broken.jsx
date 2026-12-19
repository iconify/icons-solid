import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7xp26zfa.css';
import '../../css/d/d7yhg4b6q.css';
import '../../css/x/xbmabko5p.css';
import '../../css/p/p91z6ib7j.css';
import '../../css/e/es-8kebbr.css';
import '../../css/r/rra49seoe.css';
import '../../css/x/xzg5c16xf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c7xp26zfa"/><path class="d7yhg4b6q"/><path class="xbmabko5p"/><path class="p91z6ib7j"/><path class="es-8kebbr"/><path class="rra49seoe"/><path class="xzg5c16xf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-2-broken"} {...others} />);
}

export default Component;
