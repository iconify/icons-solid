import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jw81_ul3l.css';
import '../../css/s/s0ulety3l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jw81_ul3l"/><path class="s0ulety3l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:send-horizontal"} {...others} />);
}

export default Component;
