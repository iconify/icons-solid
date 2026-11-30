import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bfn_0deaa.css';
import '../../css/g/gd4357bcy.css';
import '../../css/q/q5p94igag.css';
import '../../css/b/bmn9vp2-c.css';
import '../../css/a/avtnszbbp.css';
import '../../css/z/z9fdvtbdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bfn_0deaa"/><path class="gd4357bcy"/><path class="q5p94igag"/><path class="bmn9vp2-c"/><path class="avtnszbbp"/><path class="z9fdvtbdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:armenian-dram-duotone"} {...others} />);
}

export default Component;
