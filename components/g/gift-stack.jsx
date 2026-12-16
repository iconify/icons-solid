import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i6dw6xb_y.css';
import '../../css/y/y5lppi36m.css';
import '../../css/c/csb3isb8f.css';
import '../../css/u/uhj630s1e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i6dw6xb_y wm-k"/><path class="wm-k y5lppi36m"/><path class="csb3isb8f wm-a"/><path class="uhj630s1e wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:gift-stack"} {...others} />);
}

export default Component;
