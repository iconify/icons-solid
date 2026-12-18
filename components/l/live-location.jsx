import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a9pmnt3vq.css';
import '../../css/m/m7h7ptblz.css';
import '../../css/c/co3x7rbjb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a9pmnt3vq"/><circle class="m7h7ptblz"/><path class="co3x7rbjb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:live-location"} {...others} />);
}

export default Component;
