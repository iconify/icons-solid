import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/f/f0rfhgzdf.css';
import '../../css/b/b54tp2bzy.css';
import '../../css/j/jkr3u6b8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="f0rfhgzdf"/><path class="b54tp2bzy"/><path class="jkr3u6b8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:film-play"} {...others} />);
}

export default Component;
