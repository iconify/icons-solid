import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tnf3do1dq.css';
import '../../css/s/sxhs2wkgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tnf3do1dq"/><path class="sxhs2wkgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hammer"} {...others} />);
}

export default Component;
