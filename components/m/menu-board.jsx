import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/u/uwzyqjbqb.css';
import '../../css/r/r5zmklbqr.css';
import '../../css/j/j2_wby0te.css';
import '../../css/l/lanl0ebiz.css';
import '../../css/o/owe4vxv6f.css';
import '../../css/o/oyf2w2aof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="uwzyqjbqb"/><path class="r5zmklbqr"/><path class="j2_wby0te"/><path class="lanl0ebiz"/><path class="owe4vxv6f"/><path class="oyf2w2aof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-board"} {...others} />);
}

export default Component;
