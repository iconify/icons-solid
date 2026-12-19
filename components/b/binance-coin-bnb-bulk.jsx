import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/snhqai-_x.css';
import '../../css/c/c1czlibto.css';
import '../../css/i/ib8nd0q5h.css';
import '../../css/f/fcbhr02yb.css';
import '../../css/k/kyt2-6bro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="snhqai-_x"/><path class="c1czlibto"/><path class="ib8nd0q5h"/><path class="fcbhr02yb"/><path class="kyt2-6bro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb-bulk"} {...others} />);
}

export default Component;
