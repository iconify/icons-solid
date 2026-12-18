import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgkb7vbqt.css';
import '../../css/v/vsot_xb7t.css';
import '../../css/y/y_t2snj_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vgkb7vbqt"/><rect class="vsot_xb7t"/><path class="y_t2snj_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:invitation"} {...others} />);
}

export default Component;
