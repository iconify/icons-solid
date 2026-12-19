import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/n/n2b4zllui.css';
import '../../css/l/l-kbpzb9o.css';
import '../../css/s/s_kux380z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="n2b4zllui"/><path class="l-kbpzb9o"/><path class="s_kux380z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hex-hex"} {...others} />);
}

export default Component;
