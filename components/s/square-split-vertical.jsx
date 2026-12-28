import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wq_8b9x-g.css';
import '../../css/c/cziglibtf.css';
import '../../css/w/weddopsmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wq_8b9x-g"/><path class="cziglibtf"/><path class="weddopsmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-split-vertical"} {...others} />);
}

export default Component;
