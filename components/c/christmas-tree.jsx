import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e_8hkjmvj.css';
import '../../css/j/j2-m6pbrx.css';
import '../../css/f/f60f-lbbj.css';
import '../../css/g/gymwktbjw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e_8hkjmvj wm-k"/><path class="j2-m6pbrx wm-k"/><path class="f60f-lbbj wm-k"/><path class="gymwktbjw wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:christmas-tree"} {...others} />);
}

export default Component;
