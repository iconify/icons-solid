import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wmqum_v6j.css';
import '../../css/z/zbnfkhb8o.css';
import '../../css/e/emxwupbtd.css';
import '../../css/c/cv8-ljb-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wmqum_v6j"/><path class="zbnfkhb8o"/><path class="emxwupbtd"/><path class="cv8-ljb-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cast"} {...others} />);
}

export default Component;
