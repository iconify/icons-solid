import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/l/l-fl_9brc.css';
import '../../css/m/m5y7pu_-i.css';
import '../../css/c/cq6qfeb3y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="l-fl_9brc"/><path class="m5y7pu_-i"/><path class="cq6qfeb3y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-import-outline"} {...others} />);
}

export default Component;
