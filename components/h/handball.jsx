import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e6ivub-rn.css';
import '../../css/w/wttmspb3o.css';
import '../../css/q/qnfjf7ato.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="e6ivub-rn"/><path class="wttmspb3o"/><circle class="qnfjf7ato"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:handball"} {...others} />);
}

export default Component;
