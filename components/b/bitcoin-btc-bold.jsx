import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ua7maqfvr.css';
import '../../css/d/d9ar_0bek.css';
import '../../css/s/s-ezmqy0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ua7maqfvr"/><path class="d9ar_0bek"/><path class="s-ezmqy0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-btc-bold"} {...others} />);
}

export default Component;
