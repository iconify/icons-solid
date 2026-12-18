import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yeudj0btr.css';
import '../../css/q/q2ki-sbtd.css';
import '../../css/w/w_jk-049n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yeudj0btr"/><circle class="q2ki-sbtd"/><line x1="17.25" x2="17.25" y1="4.25" y2="14.75"/><circle class="w_jk-049n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:interrobang"} {...others} />);
}

export default Component;
