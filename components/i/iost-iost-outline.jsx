import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v6edq-d5m.css';
import '../../css/q/q80p67s4r.css';
import '../../css/b/bse55fb1c.css';
import '../../css/t/t2c73dsvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v6edq-d5m"/><path class="q80p67s4r"/><path class="bse55fb1c"/><path class="t2c73dsvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:iost-iost-outline"} {...others} />);
}

export default Component;
