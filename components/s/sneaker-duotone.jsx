import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ln5w5-b_c.css';
import '../../css/c/ccri6bbyo.css';
import '../../css/z/z6pbyqbts.css';
import '../../css/n/nhf06fbqe.css';
import '../../css/p/pdkc8dtfu.css';
import '../../css/n/nivfh3fdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ln5w5-b_c"/><path class="ccri6bbyo"/><path class="z6pbyqbts"/><path class="nhf06fbqe"/><path class="pdkc8dtfu"/><path class="nivfh3fdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sneaker-duotone"} {...others} />);
}

export default Component;
