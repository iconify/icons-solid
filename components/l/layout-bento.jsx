import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t9nlojbqf.css';
import '../../css/n/n3ruv2bqm.css';
import '../../css/g/gfh-clbds.css';
import '../../css/u/ujzqgabrc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t9nlojbqf"/><path class="n3ruv2bqm"/><path class="gfh-clbds"/><path class="ujzqgabrc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:layout-bento"} {...others} />);
}

export default Component;
