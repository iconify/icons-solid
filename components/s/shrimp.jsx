import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pa3gkmb4u.css';
import '../../css/y/yjrzc9bfg.css';
import '../../css/m/mb253i2nx.css';
import '../../css/z/zap3x27dr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pa3gkmb4u wm-k"/><path class="wm-k yjrzc9bfg"/><path class="mb253i2nx wm-k"/><path class="wm-k zap3x27dr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:shrimp"} {...others} />);
}

export default Component;
