import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6f4bn6ig.css';
import '../../css/p/pzajrrt6q.css';
import '../../css/v/vyljmlbtp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u6f4bn6ig"/><path class="pzajrrt6q"/><path class="vyljmlbtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rocket"} {...others} />);
}

export default Component;
