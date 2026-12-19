import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nan8a4b2o.css';
import '../../css/t/tg5njgmdr.css';
import '../../css/l/l5wqh3bzp.css';
import '../../css/g/g21ybisyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nan8a4b2o"/><path class="tg5njgmdr"/><path class="l5wqh3bzp"/><path class="g21ybisyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-3-bulk"} {...others} />);
}

export default Component;
