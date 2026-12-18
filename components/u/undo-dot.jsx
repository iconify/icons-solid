import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxx9n6h1a.css';
import '../../css/x/xr-tb39_u.css';
import '../../css/x/xriyyfb-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lxx9n6h1a"/><path class="xr-tb39_u"/><circle class="xriyyfb-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:undo-dot"} {...others} />);
}

export default Component;
