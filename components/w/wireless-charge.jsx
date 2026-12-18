import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvwsh8o-z.css';
import '../../css/c/cs_16xbnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xvwsh8o-z"/><path class="cs_16xbnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wireless-charge"} {...others} />);
}

export default Component;
