import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/su_w318dk.css';
import '../../css/q/q3nmwhc3z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="su_w318dk"/><path class="q3nmwhc3z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:delete"} {...others} />);
}

export default Component;
