import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gd3hwweyw.css';
import '../../css/t/tkh3o8c5o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gd3hwweyw"/><path class="tkh3o8c5o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:men"} {...others} />);
}

export default Component;
