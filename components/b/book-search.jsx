import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pujlsqvqm.css';
import '../../css/r/r07h2y9sm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pujlsqvqm"/><path class="r07h2y9sm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:book-search"} {...others} />);
}

export default Component;
