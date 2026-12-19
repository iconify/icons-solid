import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><g class="q6jngzbaq"><path class="tg9x-ybvq"/><path class="uulo2fbua"/></g><path class="uyv-hbc2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-add-twotone"} {...others} />);
}

export default Component;
