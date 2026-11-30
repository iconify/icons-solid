import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ajzvw8q5s.css';
import '../../css/a/acd0w8bso.css';
import '../../css/s/sdlmug5mp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ajzvw8q5s"/><path class="acd0w8bso"/><path class="sdlmug5mp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fingerprint"} {...others} />);
}

export default Component;
