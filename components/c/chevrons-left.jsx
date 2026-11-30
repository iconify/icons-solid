import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t_7_ic40u.css';
import '../../css/g/gueku7jez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t_7_ic40u"/><path class="gueku7jez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-left"} {...others} />);
}

export default Component;
