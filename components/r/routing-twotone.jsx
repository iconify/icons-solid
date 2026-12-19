import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tm5bqw0jl.css';
import '../../css/t/tt8qohn6j.css';
import '../../css/k/kbeqxrbhv.css';
import '../../css/i/it_edguwx.css';
import '../../css/s/s9u-ycmww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="tm5bqw0jl"/><path class="tt8qohn6j"/><path class="kbeqxrbhv"/><path class="it_edguwx"/><path class="s9u-ycmww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:routing-twotone"} {...others} />);
}

export default Component;
