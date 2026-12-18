import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h5dn_6b-c.css';
import '../../css/r/rzcskettu.css';
import '../../css/t/tmbuvhjlu.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h5dn_6b-c"/><path class="rzcskettu"/><path class="tmbuvhjlu"/><path class="yr5z-vu-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-plus"} {...others} />);
}

export default Component;
