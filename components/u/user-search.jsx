import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oht7u1b-k.css';
import '../../css/f/fzuv27bdb.css';
import '../../css/a/ar0qz4b6q.css';
import '../../css/w/w117vcc-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="oht7u1b-k"/><path class="fzuv27bdb"/><path class="ar0qz4b6q"/><path class="w117vcc-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-search"} {...others} />);
}

export default Component;
