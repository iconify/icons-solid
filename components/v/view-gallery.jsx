import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x904zobza.css';
import '../../css/f/fhgjrkb9t.css';
import '../../css/a/agzs2i6lk.css';
import '../../css/i/iv8w6tk0f.css';
import '../../css/w/wtsov983d.css';
import '../../css/o/oqjhudq_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="x904zobza"/><path class="fhgjrkb9t"/><circle class="agzs2i6lk"/><rect class="iv8w6tk0f"/><rect class="wtsov983d"/><rect class="oqjhudq_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:view-gallery"} {...others} />);
}

export default Component;
