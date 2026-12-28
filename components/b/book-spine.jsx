import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g9xr_0nhr.css';
import '../../css/z/zwahleboa.css';
import '../../css/t/tfk3fi04j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g9xr_0nhr"/><path class="zwahleboa"/><path class="tfk3fi04j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-spine"} {...others} />);
}

export default Component;
