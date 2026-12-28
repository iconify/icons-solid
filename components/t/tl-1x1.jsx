import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q-afonb4l.css';
import '../../css/n/nakvj-b_m.css';
import '../../css/c/covgrc7ct.css';
import '../../css/e/edj0wgf1r.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="q-afonb4l"/><path class="nakvj-b_m"/><path class="covgrc7ct"/><path class="edj0wgf1r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tl-1x1"} {...others} />);
}

export default Component;
