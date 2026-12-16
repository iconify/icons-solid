import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oppfwroeu.css';
import '../../css/t/tmk0jig2n.css';
import '../../css/b/b7r5ksb3r.css';
import '../../css/t/tkkfb6bin.css';
import '../../css/j/j5kornb6t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oppfwroeu wm-k"/><path class="tmk0jig2n wm-k"/><path class="b7r5ksb3r wm-k"/><path class="tkkfb6bin wm-a"/><path class="j5kornb6t wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:squirrel"} {...others} />);
}

export default Component;
