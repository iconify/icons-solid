import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/atxpbibgu.css';
import '../../css/a/alpu39b4v.css';
import '../../css/t/tdeifqbtu.css';
import '../../css/v/vt2zxx0nf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="atxpbibgu"/><path class="alpu39b4v"/><path class="tdeifqbtu"/><path class="vt2zxx0nf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:contrast"} {...others} />);
}

export default Component;
