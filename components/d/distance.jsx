import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kyf5vvbjd.css';
import '../../css/i/ic-z17z0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kyf5vvbjd"/><line x1="6" x2="18" y1="17.5" y2="17.5"/><path class="ic-z17z0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:distance"} {...others} />);
}

export default Component;
