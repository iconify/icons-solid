import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qlhez3etu.css';
import '../../css/e/e_nyvfbvj.css';
import '../../css/m/ma3ee0kgj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qlhez3etu"/><path class="e_nyvfbvj"/><path class="ma3ee0kgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-bold"} {...others} />);
}

export default Component;
