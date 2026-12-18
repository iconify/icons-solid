import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1kb27bwr.css';
import '../../css/w/wghpo9zqf.css';
import '../../css/n/njqgqq38p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i1kb27bwr"/><path class="wghpo9zqf"/><path class="njqgqq38p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:coins"} {...others} />);
}

export default Component;
