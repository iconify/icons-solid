import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qrx8ibryl.css';
import '../../css/q/q8dw3zb1u.css';
import '../../css/h/ha4bf_bug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qrx8ibryl"/><path class="q8dw3zb1u"/><path class="ha4bf_bug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:croissant"} {...others} />);
}

export default Component;
