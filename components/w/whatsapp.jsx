import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/r/rz2j_kblt.css';
import '../../css/l/lwywyr7lw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="rz2j_kblt"/><path class="lwywyr7lw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:whatsapp"} {...others} />);
}

export default Component;
