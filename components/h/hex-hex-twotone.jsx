import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/q/qaithbb4e.css';
import '../../css/q/q4bm6tbpa.css';
import '../../css/x/xd6j01b0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="qaithbb4e"/><path class="q4bm6tbpa"/><path class="xd6j01b0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hex-hex-twotone"} {...others} />);
}

export default Component;
