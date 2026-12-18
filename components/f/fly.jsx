import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n3vplac1k.css';
import '../../css/l/ldwz_fb8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="n3vplac1k"/><path class="ldwz_fb8w"/><line x1="9.5" x2="14.5" y1="14.75" y2="14.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fly"} {...others} />);
}

export default Component;
