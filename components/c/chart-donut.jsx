import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b70k-gblt.css';
import '../../css/n/nuoshtb8p.css';
import '../../css/d/dmaqr_bzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b70k-gblt"/><path class="nuoshtb8p"/><path class="dmaqr_bzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-donut"} {...others} />);
}

export default Component;
