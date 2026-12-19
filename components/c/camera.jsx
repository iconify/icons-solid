import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2wj_xbtz.css';
import '../../css/d/dblwtij6k.css';
import '../../css/s/ss0r43b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d2wj_xbtz"/><path class="dblwtij6k"/><path class="ss0r43b7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera"} {...others} />);
}

export default Component;
