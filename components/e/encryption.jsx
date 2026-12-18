import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vb0owj15o.css';
import '../../css/l/lsqjti3ii.css';
import '../../css/n/nf145y9kv.css';
import '../../css/n/na089c1zs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vb0owj15o"/><path class="lsqjti3ii"/><rect class="nf145y9kv"/><path class="na089c1zs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:encryption"} {...others} />);
}

export default Component;
