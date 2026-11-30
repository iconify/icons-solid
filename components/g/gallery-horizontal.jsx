import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m8cf4vb5m.css';
import '../../css/t/tgvfhnabb.css';
import '../../css/x/x3vlswf_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m8cf4vb5m"/><path class="tgvfhnabb"/><path class="x3vlswf_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-horizontal"} {...others} />);
}

export default Component;
