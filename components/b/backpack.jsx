import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b1kmzfbqn.css';
import '../../css/l/lj26rnb5z.css';
import '../../css/f/fqpm-9b7w.css';
import '../../css/j/jlheohbqw.css';
import '../../css/f/fu7oxbc-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="b1kmzfbqn wm-shadow"/><path class="lj26rnb5z wm-shadow"/><path class="fqpm-9b7w"/><path class="jlheohbqw"/><path class="fu7oxbc-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:backpack"} {...others} />);
}

export default Component;
