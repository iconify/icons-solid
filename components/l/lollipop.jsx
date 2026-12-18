import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xo9bvn1yl.css';
import '../../css/j/jkjezzrey.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="xo9bvn1yl"/><path class="jkjezzrey"/><line x1="14.95" x2="20.5" y1="14.95" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lollipop"} {...others} />);
}

export default Component;
