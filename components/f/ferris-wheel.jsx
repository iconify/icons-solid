import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tw67rpbvu.css';
import '../../css/c/c3lq7ii-k.css';
import '../../css/x/xdzp9xbzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tw67rpbvu"/><path class="c3lq7ii-k"/><path class="xdzp9xbzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ferris-wheel"} {...others} />);
}

export default Component;
