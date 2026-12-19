import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwpak7bpf.css';
import '../../css/d/duwxcdcsk.css';
import '../../css/c/cj8fn-1ju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nwpak7bpf"/><path class="duwxcdcsk"/><path class="cj8fn-1ju"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-bag-twotone"} {...others} />);
}

export default Component;
