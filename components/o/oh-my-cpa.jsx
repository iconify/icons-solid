import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xt2oaobeg.css';
import '../../css/m/mh_4_7b9w.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="xt2oaobeg"/><path class="mh_4_7b9w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:oh-my-cpa"} {...others} />);
}

export default Component;
