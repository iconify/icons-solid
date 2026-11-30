import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k32iw1g1d.css';
import '../../css/t/tz0bfvh2n.css';
import '../../css/s/s2l1-m34b.css';
import '../../css/e/e4bd3bc1j.css';
import '../../css/l/l0ay_5b3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k32iw1g1d"/><path class="tz0bfvh2n"/><path class="s2l1-m34b"/><path class="e4bd3bc1j"/><path class="l0ay_5b3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wardrobe"} {...others} />);
}

export default Component;
