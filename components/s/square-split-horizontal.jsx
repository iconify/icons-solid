import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/da_it5yta.css';
import '../../css/y/yt1fzmb9i.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="da_it5yta"/><path class="yt1fzmb9i"/><path class="lxqdbpbzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-split-horizontal"} {...others} />);
}

export default Component;
