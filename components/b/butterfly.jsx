import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gh9gn_bil.css';
import '../../css/f/f7hpmk9pn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gh9gn_bil"/><line x1="12" x2="12" y1="8.5" y2="17.5"/><path class="f7hpmk9pn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:butterfly"} {...others} />);
}

export default Component;
