import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cuvj83_0k.css';
import '../../css/t/ts9lt6bnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cuvj83_0k"/><path class="ts9lt6bnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:nut"} {...others} />);
}

export default Component;
