import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n2pec44bz.css';
import '../../css/n/nz-z_xb7u.css';
import '../../css/t/t11adccif.css';
import '../../css/a/agldopbln.css';
import '../../css/l/lfr091b-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n2pec44bz"/><path class="nz-z_xb7u"/><path class="t11adccif"/><path class="agldopbln"/><path class="lfr091b-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:piggy-bank"} {...others} />);
}

export default Component;
