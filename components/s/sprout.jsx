import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r--dn2bkx.css';
import '../../css/s/s4jww4baa.css';
import '../../css/a/agtqmjp6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r--dn2bkx"/><path class="s4jww4baa"/><path class="agtqmjp6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sprout"} {...others} />);
}

export default Component;
