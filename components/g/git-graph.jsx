import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wqaa-ybup.css';
import '../../css/n/n493a6bax.css';
import '../../css/m/mwskapbuk.css';
import '../../css/t/t46ca4bhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wqaa-ybup"/><path class="n493a6bax"/><path class="mwskapbuk"/><path class="t46ca4bhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-graph"} {...others} />);
}

export default Component;
