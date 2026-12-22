import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/l21lvwbfw.css';
import '../../css/d/d3xucnbsl.css';
import '../../css/m/mggseab-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="l21lvwbfw"/><path class="d3xucnbsl"/><path class="mggseab-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:moon-star"} {...others} />);
}

export default Component;
