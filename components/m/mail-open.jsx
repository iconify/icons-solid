import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/trws1kwow.css';
import '../../css/w/wbk-jpxmr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="trws1kwow"/><path class="wbk-jpxmr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-open"} {...others} />);
}

export default Component;
