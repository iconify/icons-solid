import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/n/n7o2wnzsv.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/m/m-p6931sl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="n7o2wnzsv"/><path class="zvwj1nbbq"/><path class="m-p6931sl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-center"} {...others} />);
}

export default Component;
