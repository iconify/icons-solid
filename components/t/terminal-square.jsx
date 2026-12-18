import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rnzrkhbzk.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/f/fj17ykbet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rnzrkhbzk"/><path class="sul8xtbfm"/><path class="fj17ykbet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:terminal-square"} {...others} />);
}

export default Component;
