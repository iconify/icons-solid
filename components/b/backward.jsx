import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pr7u59cax.css';
import '../../css/c/cdhdn4b0a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pr7u59cax"/><path class="cdhdn4b0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:backward"} {...others} />);
}

export default Component;
