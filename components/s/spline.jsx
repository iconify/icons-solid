import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oi5easovm.css';
import '../../css/u/ue77knbwv.css';
import '../../css/a/aoln2pzyr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oi5easovm"/><path class="ue77knbwv"/><path class="aoln2pzyr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spline"} {...others} />);
}

export default Component;
