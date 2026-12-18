import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pn8s0lbla.css';
import '../../css/g/g-h828y2l.css';
import '../../css/p/pfioo9bzj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pn8s0lbla"/><path class="g-h828y2l"/><path class="pfioo9bzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:headphones"} {...others} />);
}

export default Component;
