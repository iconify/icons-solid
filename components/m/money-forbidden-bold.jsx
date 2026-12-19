import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwnpgv3-c.css';
import '../../css/x/xion5pbdh.css';
import '../../css/u/uege8vbyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cwnpgv3-c"/><path class="xion5pbdh"/><path class="uege8vbyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-forbidden-bold"} {...others} />);
}

export default Component;
