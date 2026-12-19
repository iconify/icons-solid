import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tzy7zk6ir.css';
import '../../css/h/h5076b9en.css';
import '../../css/j/jd3xtjbcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tzy7zk6ir"/><path class="h5076b9en"/><path class="jd3xtjbcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:device-message-bold"} {...others} />);
}

export default Component;
