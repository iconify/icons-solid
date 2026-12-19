import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgib97-et.css';
import '../../css/a/ad2acjs6h.css';
import '../../css/j/ji6rs68gc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zgib97-et"/><path class="ad2acjs6h"/><path class="ji6rs68gc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ghost-twotone"} {...others} />);
}

export default Component;
