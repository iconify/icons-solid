import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/blubr3k9d.css';
import '../../css/l/l8wv9ebvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="blubr3k9d"/><path class="l8wv9ebvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:external-link"} {...others} />);
}

export default Component;
