import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u5wmu6hoi.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/k/kghw9cbfr.css';
import '../../css/m/mcd1xobeq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u5wmu6hoi"/><path class="boz1ay-3b"/><path class="kghw9cbfr"/><path class="mcd1xobeq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-search-corner"} {...others} />);
}

export default Component;
