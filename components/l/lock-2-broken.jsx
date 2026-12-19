import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fg4t7bcir.css';
import '../../css/c/cr377tu4x.css';
import '../../css/g/gx8eoubpf.css';
import '../../css/k/k5onilbum.css';
import '../../css/p/pl4zu9_2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fg4t7bcir"/><path class="cr377tu4x"/><path class="gx8eoubpf"/><path class="k5onilbum"/><path class="pl4zu9_2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-2-broken"} {...others} />);
}

export default Component;
