import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y3vv-4yvr.css';
import '../../css/r/rtm4w-_gm.css';
import '../../css/e/edd1q3bvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y3vv-4yvr"/><path class="rtm4w-_gm"/><path class="edd1q3bvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:vault"} {...others} />);
}

export default Component;
