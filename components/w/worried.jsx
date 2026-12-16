import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/o2k-usb0q.css';
import '../../css/d/d4fhygb2d.css';
import '../../css/k/kj8640bnz.css';
import '../../css/v/v8hkkpymi.css';
import '../../css/s/s_6f8ltyu.css';
import '../../css/c/c1o9_x1ie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="o2k-usb0q"/><path class="d4fhygb2d wm-s"/><path class="kj8640bnz wm-shine"/><path class="v8hkkpymi wm-k"/><path class="s_6f8ltyu wm-a"/><path class="c1o9_x1ie wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:worried"} {...others} />);
}

export default Component;
