import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cf0ksl4df.css';
import '../../css/c/czyyt7b0j.css';
import '../../css/i/ihmxikbsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cf0ksl4df"/><path class="czyyt7b0j"/><path class="ihmxikbsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:watch"} {...others} />);
}

export default Component;
