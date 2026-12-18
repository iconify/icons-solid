import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9dgfdckx.css';
import '../../css/i/ij8duubnl.css';
import '../../css/v/vnk48hs6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m9dgfdckx"/><path class="ij8duubnl"/><path class="vnk48hs6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fold-horizontal"} {...others} />);
}

export default Component;
