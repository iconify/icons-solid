import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sx35bzklc.css';
import '../../css/a/apt97vbwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sx35bzklc"/><path class="apt97vbwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:text-size"} {...others} />);
}

export default Component;
