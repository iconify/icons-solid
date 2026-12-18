import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uwupswb-n.css';
import '../../css/q/qux79xbpw.css';
import '../../css/l/l9ciukyqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uwupswb-n"/><path class="qux79xbpw"/><path class="l9ciukyqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:leaf"} {...others} />);
}

export default Component;
