import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3n6zudtz.css';
import '../../css/b/bpni2ysen.css';
import '../../css/j/j2afv0vtl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3n6zudtz"/><path class="bpni2ysen"/><path class="j2afv0vtl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-like-twotone"} {...others} />);
}

export default Component;
