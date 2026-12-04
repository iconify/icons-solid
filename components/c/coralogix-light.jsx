import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/isxw74bty.css';
import '../../css/v/v8yi4lbln.css';
import '../../css/c/cnd8rjbup.css';

const viewBox = {"width":162.4,"height":162.8,"left":-272.6,"top":-91.2};
const content = `<g class="isxw74bty"><path class="v8yi4lbln"/><path class="cnd8rjbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:coralogix-light"} {...others} />);
}

export default Component;
