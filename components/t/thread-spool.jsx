import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jg8n9ccbv.css';
import '../../css/g/gw_whdbkg.css';
import '../../css/b/bg89gyb1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jg8n9ccbv"/><rect class="gw_whdbkg"/><path class="bg89gyb1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thread-spool"} {...others} />);
}

export default Component;
