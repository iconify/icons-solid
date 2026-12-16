import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t7-974blp.css';
import '../../css/l/lgp_gnssh.css';
import '../../css/s/s5gaiifhl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t7-974blp wm-k"/><path class="lgp_gnssh wm-k"/><path class="s5gaiifhl wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:sleigh"} {...others} />);
}

export default Component;
