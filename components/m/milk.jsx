import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6pz7giey.css';
import '../../css/s/sf_wg5b9a.css';
import '../../css/f/f8b5r6bmf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b6pz7giey"/><rect class="sf_wg5b9a"/><line x1="6.5" x2="17.5" y1="9.5" y2="9.5"/><path class="f8b5r6bmf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:milk"} {...others} />);
}

export default Component;
