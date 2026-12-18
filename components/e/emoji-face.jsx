import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pr52f_b5y.css';
import '../../css/s/sxc2_gbew.css';
import '../../css/p/p1k054b7u.css';
import '../../css/t/tdh8_1jkg.css';
import '../../css/y/y-s_oob3n.css';
import '../../css/l/l0f5bbqog.css';
import '../../css/w/wqycrtbbv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="pr52f_b5y"><path class="sxc2_gbew"/><path class="p1k054b7u"/><path class="tdh8_1jkg"/><path class="y-s_oob3n"/><path class="l0f5bbqog"/><path class="wqycrtbbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-face"} {...others} />);
}

export default Component;
