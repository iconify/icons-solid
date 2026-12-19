import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zi_rh1bfc.css';
import '../../css/m/m8uw2nc-d.css';
import '../../css/n/n63c5xb6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zi_rh1bfc"/><path class="m8uw2nc-d"/><path class="n63c5xb6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:usd-coin-usdc-bold"} {...others} />);
}

export default Component;
