import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fxpay4bqw.css';
import '../../css/k/kr1oxxbws.css';
import '../../css/q/qc1hcsf0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fxpay4bqw wm-k"/><path class="kr1oxxbws wm-a"/><circle class="qc1hcsf0g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mehndi-hand"} {...others} />);
}

export default Component;
