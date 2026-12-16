import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qeqfxg4zq.css';
import '../../css/k/ktq6hup5k.css';
import '../../css/v/vs697jb-y.css';
import '../../css/n/nxpq_7bem.css';
import '../../css/q/qo4nr359x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qeqfxg4zq wm-shadow"/><path class="ktq6hup5k wm-shadow"/><path class="vs697jb-y"/><path class="nxpq_7bem"/><path class="qo4nr359x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:mehndi-hand"} {...others} />);
}

export default Component;
