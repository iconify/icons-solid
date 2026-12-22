import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p59hpdbda.css';
import '../../css/u/ub9dw2zhh.css';
import '../../css/t/tobuz8bah.css';
import '../../css/y/yqy_0abzx.css';
import '../../css/x/xhz5rjb9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p59hpdbda"/><path class="ub9dw2zhh"/><path class="tobuz8bah"/><path class="yqy_0abzx"/><path class="xhz5rjb9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-lock"} {...others} />);
}

export default Component;
