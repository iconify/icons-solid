import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x6gte_wie.css';
import '../../css/k/kzlk_cb1s.css';
import '../../css/u/u706_kb6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x6gte_wie"/><path class="kzlk_cb1s"/><path class="u706_kb6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flashlight"} {...others} />);
}

export default Component;
