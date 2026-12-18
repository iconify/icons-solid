import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/r/rxkj-vbye.css';
import '../../css/k/kl3ju7z7w.css';
import '../../css/f/fqsfltbez.css';
import '../../css/l/lzk98d98b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="rxkj-vbye"/><path class="kl3ju7z7w"/><path class="fqsfltbez"/><path class="lzk98d98b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-search-2"} {...others} />);
}

export default Component;
