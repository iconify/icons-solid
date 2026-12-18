import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1qzstdcu.css';
import '../../css/r/rkrruvb8e.css';
import '../../css/w/wv-rkng5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b1qzstdcu"/><line x1="8" x2="10.75" y1="18.25" y2="18.25"/><circle class="rkrruvb8e"/><circle class="wv-rkng5y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inhaler"} {...others} />);
}

export default Component;
