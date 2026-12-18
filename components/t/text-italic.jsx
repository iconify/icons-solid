import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ljetz3k3n.css';
import '../../css/w/ws44_-bjy.css';
import '../../css/e/e1725xbag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ljetz3k3n"/><path class="ws44_-bjy"/><path class="e1725xbag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-italic"} {...others} />);
}

export default Component;
