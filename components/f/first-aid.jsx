import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sic3b4b-q.css';
import '../../css/q/qdknh9alr.css';
import '../../css/w/w26bkoo3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sic3b4b-q"/><path class="qdknh9alr"/><path class="w26bkoo3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:first-aid"} {...others} />);
}

export default Component;
