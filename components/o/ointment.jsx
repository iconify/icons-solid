import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kgf8zfrih.css';
import '../../css/w/w0wiot47j.css';
import '../../css/k/ktppecbid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kgf8zfrih"/><path class="w0wiot47j"/><path class="ktppecbid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ointment"} {...others} />);
}

export default Component;
