import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lomiqkblr.css';
import '../../css/r/r83pu7bhh.css';
import '../../css/n/nckictbxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lomiqkblr"/><path class="r83pu7bhh"/><path class="nckictbxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-twotone"} {...others} />);
}

export default Component;
