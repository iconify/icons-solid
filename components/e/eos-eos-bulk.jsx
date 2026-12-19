import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hoadj3nds.css';
import '../../css/q/qb34-1bxa.css';
import '../../css/s/smtd92ddr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hoadj3nds"/><path class="qb34-1bxa"/><path class="smtd92ddr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eos-eos-bulk"} {...others} />);
}

export default Component;
