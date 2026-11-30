import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u9ggxib3u.css';
import '../../css/o/olfobu8hf.css';
import '../../css/w/wd2_nccvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u9ggxib3u"/><path class="olfobu8hf"/><path class="wd2_nccvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tree-palm"} {...others} />);
}

export default Component;
