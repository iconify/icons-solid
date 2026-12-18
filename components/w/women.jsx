import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xicaijvzd.css';
import '../../css/l/lubpx9bhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xicaijvzd"/><path class="lubpx9bhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:women"} {...others} />);
}

export default Component;
