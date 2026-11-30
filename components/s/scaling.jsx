import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q_72jsb6u.css';
import '../../css/o/oy3076fbj.css';
import '../../css/b/b88rx_b7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q_72jsb6u"/><path class="oy3076fbj"/><path class="b88rx_b7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scaling"} {...others} />);
}

export default Component;
