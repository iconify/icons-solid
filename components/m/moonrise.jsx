import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skd4orbvd.css';
import '../../css/k/ko91n5eeh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="skd4orbvd"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/><line x1="18.5" x2="18.5" y1="15.5" y2="4"/><path class="ko91n5eeh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moonrise"} {...others} />);
}

export default Component;
