import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/je9ds__ta.css';
import '../../css/b/b0gx_qyvk.css';
import '../../css/q/qddlbr33o.css';
import '../../css/b/b13lzbbld.css';
import '../../css/y/yrw28xbaa.css';
import '../../css/x/xa6fqu-zf.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="je9ds__ta"/><path class="b0gx_qyvk"/><path class="qddlbr33o"/><path class="b13lzbbld"/><path class="yrw28xbaa"/><path class="xa6fqu-zf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:openshift-wordmark"} {...others} />);
}

export default Component;
