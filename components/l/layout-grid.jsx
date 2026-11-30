import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gl0wfnqhm.css';
import '../../css/f/fpnznpb9s.css';
import '../../css/w/wunhrcbgg.css';
import '../../css/q/q3_gnxqqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gl0wfnqhm"/><path class="fpnznpb9s"/><path class="wunhrcbgg"/><path class="q3_gnxqqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-grid"} {...others} />);
}

export default Component;
