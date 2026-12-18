import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/my1fqh17p.css';
import '../../css/a/aqndflbtb.css';
import '../../css/g/gzewpmcnl.css';
import '../../css/u/u-2ivqbit.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="my1fqh17p"/><rect class="aqndflbtb"/><circle class="gzewpmcnl"/><path class="u-2ivqbit"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sunscreen"} {...others} />);
}

export default Component;
