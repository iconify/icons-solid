import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sm7ypogqr.css';
import '../../css/x/xny-4mtbp.css';
import '../../css/v/ve0xxabbk.css';
import '../../css/s/sdxjb0bfg.css';
import '../../css/j/j72fuvpli.css';
import '../../css/o/o2i86qb_j.css';
import '../../css/d/dmfbhlh9l.css';
import '../../css/c/cqcgg6h1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sm7ypogqr"/><path class="xny-4mtbp"/><path class="ve0xxabbk"/><path class="sdxjb0bfg"/><path class="xny-4mtbp"/><path class="j72fuvpli"/><path class="o2i86qb_j"/><path class="dmfbhlh9l"/><path class="cqcgg6h1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:drum-duotone"} {...others} />);
}

export default Component;
