import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/up5f5lbsl.css';
import '../../css/g/g1t73gbkg.css';
import '../../css/p/ps-i5-meg.css';
import '../../css/k/khl9s36hy.css';
import '../../css/k/k6nj2fbya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="up5f5lbsl"/><path class="g1t73gbkg"/><path class="ps-i5-meg"/><path class="khl9s36hy"/><path class="k6nj2fbya"/><path class="up5f5lbsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-clock-duotone"} {...others} />);
}

export default Component;
