import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2doikbky.css';
import '../../css/g/gl_vod26d.css';
import '../../css/l/lmpu0ek_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="d2doikbky"/><rect class="gl_vod26d"/><path class="lmpu0ek_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cable"} {...others} />);
}

export default Component;
