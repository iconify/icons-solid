import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/ij9ym4dkr.css';
import '../../css/z/zv62064xv.css';
import '../../css/u/u52158hby.css';
import '../../css/n/nuzhdsabb.css';
import '../../css/u/uz5sr1e6p.css';
import '../../css/r/ryfhk5bfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ij9ym4dkr"/><path class="zv62064xv"/><path class="u52158hby"/><path class="nuzhdsabb"/><path class="uz5sr1e6p"/><path class="ryfhk5bfb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:diamond-2"} {...others} />);
}

export default Component;
