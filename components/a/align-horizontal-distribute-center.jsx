import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o3ts4swqv.css';
import '../../css/l/l_jiydbvr.css';
import '../../css/s/s-7no5gzf.css';
import '../../css/i/ibmc5ibss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o3ts4swqv"/><path class="l_jiydbvr"/><path class="s-7no5gzf"/><path class="ibmc5ibss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-horizontal-distribute-center"} {...others} />);
}

export default Component;
