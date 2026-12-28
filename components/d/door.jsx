import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xq9dx6izr.css';
import '../../css/z/zpxokybjy.css';
import '../../css/x/xja4v1ths.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xq9dx6izr"/><path class="zpxokybjy"/><path class="xja4v1ths"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:door"} {...others} />);
}

export default Component;
