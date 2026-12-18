import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/doc_bzbiv.css';
import '../../css/e/elchtm9uc.css';
import '../../css/n/ne-7c9u8b.css';
import '../../css/x/xlvj1bbnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="doc_bzbiv"/><path class="elchtm9uc"/><path class="ne-7c9u8b"/><path class="xlvj1bbnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:repeat-3"} {...others} />);
}

export default Component;
