import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tmj7b4t9k.css';
import '../../css/x/x096ecb-f.css';
import '../../css/j/jxpqm-lzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tmj7b4t9k"/><path class="x096ecb-f"/><path class="jxpqm-lzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:download"} {...others} />);
}

export default Component;
