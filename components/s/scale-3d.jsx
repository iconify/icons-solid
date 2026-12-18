import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj91eqtga.css';
import '../../css/z/zwo7l2bph.css';
import '../../css/x/xeunebc-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lj91eqtga"/><path class="zwo7l2bph"/><line x1="15" x2="20.5" y1="9" y2="3.5"/><path class="xeunebc-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scale-3d"} {...others} />);
}

export default Component;
