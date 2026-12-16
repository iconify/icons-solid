import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x9sfooctd.css';
import '../../css/h/hqo9y8b4h.css';
import '../../css/o/oxybwl9kg.css';
import '../../css/b/bhroggf5z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k x9sfooctd"/><path class="hqo9y8b4h wm-k"/><path class="oxybwl9kg wm-k"/><path class="bhroggf5z wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:fire-extinguisher"} {...others} />);
}

export default Component;
