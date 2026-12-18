import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b59khdjgr.css';
import '../../css/o/o1_mn3b9m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b59khdjgr"/><path class="o1_mn3b9m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile-rotate"} {...others} />);
}

export default Component;
