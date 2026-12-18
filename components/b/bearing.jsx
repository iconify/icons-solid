import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/g/gp0egaclj.css';
import '../../css/u/u2-ej509e.css';
import '../../css/n/n8gsxcc_t.css';
import '../../css/h/hzts-rb0q.css';
import '../../css/r/rubcz-byo.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/g/gbru2cc8v.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/s/sylo2gbsa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="gp0egaclj"/><circle class="u2-ej509e"/><circle class="n8gsxcc_t"/><circle class="hzts-rb0q"/><circle class="rubcz-byo"/><circle class="dmzu3ubtm"/><circle class="gbru2cc8v"/><circle class="ez-0vibuq"/><circle class="sylo2gbsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bearing"} {...others} />);
}

export default Component;
