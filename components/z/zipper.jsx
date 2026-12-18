import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-3w4pbqz.css';
import '../../css/f/fv-25ib_r.css';
import '../../css/o/oxm3z_brc.css';
import '../../css/o/ojdt6tbhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h-3w4pbqz"/><path class="fv-25ib_r"/><rect class="oxm3z_brc"/><path class="ojdt6tbhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:zipper"} {...others} />);
}

export default Component;
