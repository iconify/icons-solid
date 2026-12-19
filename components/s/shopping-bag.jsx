import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwpak7bpf.css';
import '../../css/d/dajofjblj.css';
import '../../css/h/h0w4qobqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nwpak7bpf"/><path class="dajofjblj"/><path class="h0w4qobqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-bag"} {...others} />);
}

export default Component;
