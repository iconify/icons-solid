import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t-3fgoits.css';
import '../../css/d/dquic848h.css';
import '../../css/y/yqy_0abzx.css';
import '../../css/x/xhz5rjb9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t-3fgoits"/><path class="dquic848h"/><path class="yqy_0abzx"/><path class="xhz5rjb9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-lock"} {...others} />);
}

export default Component;
