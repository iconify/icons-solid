import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh-cscc9c.css';
import '../../css/y/yb0bwztuj.css';
import '../../css/a/auyx7pblu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kh-cscc9c"/><path class="yb0bwztuj"/><path class="auyx7pblu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-intersect"} {...others} />);
}

export default Component;
