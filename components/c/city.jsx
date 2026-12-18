import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sikiigklf.css';
import '../../css/c/c_npl4bno.css';
import '../../css/p/p2wh724kv.css';
import '../../css/e/ekpdw-ouy.css';
import '../../css/d/dmzu3ubtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sikiigklf"/><line x1="8.5" x2="8.5" y1="10" y2="21"/><line x1="15.5" x2="15.5" y1="12" y2="21"/><circle class="c_npl4bno"/><circle class="p2wh724kv"/><circle class="ekpdw-ouy"/><circle class="dmzu3ubtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:city"} {...others} />);
}

export default Component;
