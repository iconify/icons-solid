import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/so51j7pae.css';
import '../../css/f/facn1g9on.css';
import '../../css/a/as86yhbof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="so51j7pae"/><path class="facn1g9on"/><path class="as86yhbof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sitemap"} {...others} />);
}

export default Component;
