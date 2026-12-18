import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hsw_ibb3m.css';
import '../../css/a/atr8hqb_v.css';
import '../../css/y/yby38ep8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hsw_ibb3m"/><path class="atr8hqb_v"/><path class="yby38ep8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pin-check"} {...others} />);
}

export default Component;
