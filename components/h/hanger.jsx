import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mq9d_3lgr.css';
import '../../css/t/t95gfnboe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mq9d_3lgr"/><path class="t95gfnboe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hanger"} {...others} />);
}

export default Component;
