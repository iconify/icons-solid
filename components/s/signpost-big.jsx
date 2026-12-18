import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k9sn_ubik.css';
import '../../css/l/lq38ieahf.css';
import '../../css/l/l4zgbrbnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k9sn_ubik"/><path class="lq38ieahf"/><path class="l4zgbrbnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:signpost-big"} {...others} />);
}

export default Component;
