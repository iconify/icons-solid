import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/weokchb_t.css';
import '../../css/t/t4ejn-81u.css';
import '../../css/v/v6-7r4blb.css';
import '../../css/t/tdl0s1b5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="weokchb_t"/><path class="t4ejn-81u"/><path class="v6-7r4blb"/><path class="tdl0s1b5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:fish-off"} {...others} />);
}

export default Component;
