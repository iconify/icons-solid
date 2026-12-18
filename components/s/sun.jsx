import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/t/tgdpy7w4h.css';
import '../../css/n/nzbkg4blc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="tgdpy7w4h"/><path class="nzbkg4blc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sun"} {...others} />);
}

export default Component;
