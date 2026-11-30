import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/ms_pem66l.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/r/r7qn4m08c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ms_pem66l"/><path class="yisdr-bxs"/><path class="r7qn4m08c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database"} {...others} />);
}

export default Component;
